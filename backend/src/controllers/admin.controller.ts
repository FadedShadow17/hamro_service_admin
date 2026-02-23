import { Request, Response, NextFunction } from 'express';
import { loginSchema } from '../dtos/admin.dto';
import { verifyAdminPassword, getAdminCredentials } from '../models/admin.model';
import { signToken } from '../services/auth.service';
import { AuthRequest } from '../middlewares/auth.middleware';
import { HttpError } from '../errors/http-error';
import { VERIFICATION_STATUS } from '../config/constants';
import '../models';
import { User } from '../models/user.model';
import { ProviderProfile } from '../models/provider-profile.model';
import { Contact } from '../models/contact.model';

export class AdminController {
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dto = loginSchema.parse(req.body);
      const credentials = await getAdminCredentials();

      if (dto.email !== credentials.email) {
        throw new HttpError(401, 'Invalid email or password');
      }

      const isValidPassword = await verifyAdminPassword(dto.password);
      if (!isValidPassword) {
        throw new HttpError(401, 'Invalid email or password');
      }

      const token = signToken({
        id: 'admin',
        email: credentials.email,
        username: credentials.username,
        role: 'admin',
      });

      const maxAge = 24 * 60 * 60 * 1000;

      res.cookie('adminToken', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge,
      });

      res.status(200).json({
        message: 'Login successful',
        admin: {
          username: credentials.username,
          email: credentials.email,
          role: 'admin',
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.clearCookie('adminToken');
      res.status(200).json({
        message: 'Logout successful',
      });
    } catch (error) {
      next(error);
    }
  }

  async getUsers(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await User.find({}, 'name email role createdAt').sort({ createdAt: -1 });

      res.status(200).json({
        users: users.map((user: any) => ({
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
        })),
      });
    } catch (error) {
      next(error);
    }
  }

  async getProviders(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const providers = await ProviderProfile.find({})
        .populate('userId', 'name email')
        .select('userId verificationStatus createdAt')
        .sort({ createdAt: -1 });

      const providersWithUserInfo = providers.map((provider: any) => {
        const userId = provider.userId?._id || provider.userId;
        const userName = provider.userId?.name;
        const userEmail = provider.userId?.email;
        
        return {
          id: provider._id.toString(),
          userId: userId?.toString() || 'N/A',
          name: userName || 'N/A',
          email: userEmail || 'N/A',
          verificationStatus: provider.verificationStatus || 'pending',
          createdAt: provider.createdAt,
        };
      });

      res.status(200).json({
        providers: providersWithUserInfo,
      });
    } catch (error) {
      next(error);
    }
  }

  async getReports(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const reports = await Contact.find({}, 'name email message subject category status createdAt')
        .sort({ createdAt: -1 });

      res.status(200).json({
        reports: reports.map((report: any) => ({
          id: report._id.toString(),
          name: report.name,
          email: report.email,
          message: report.message,
          subject: report.subject,
          category: report.category,
          status: report.status,
          createdAt: report.createdAt,
        })),
      });
    } catch (error) {
      next(error);
    }
  }

  async getVerifications(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const verifications = await ProviderProfile.find({
        verificationStatus: 'pending',
        $or: [
          { citizenshipFrontImage: { $exists: true, $ne: null, $ne: '' } },
          { citizenshipBackImage: { $exists: true, $ne: null, $ne: '' } },
          { profileImage: { $exists: true, $ne: null, $ne: '' } },
          { selfieImage: { $exists: true, $ne: null, $ne: '' } },
        ],
      })
        .populate('userId', 'name email')
        .select('userId verificationStatus citizenshipFrontImage citizenshipBackImage profileImage selfieImage fullName citizenshipNumber serviceRole createdAt')
        .sort({ createdAt: -1 });

      const verificationsWithUserInfo = verifications.map((verification: any) => {
        const userId = verification.userId?._id || verification.userId;
        const userName = verification.userId?.name;
        const userEmail = verification.userId?.email;
        
        return {
          id: verification._id.toString(),
          providerId: verification._id.toString(),
          userId: userId?.toString() || 'N/A',
          providerName: verification.fullName || userName || 'N/A',
          email: userEmail || 'N/A',
          citizenshipNumber: verification.citizenshipNumber || 'N/A',
          serviceRole: verification.serviceRole || 'N/A',
          verificationStatus: verification.verificationStatus || 'pending',
          documents: {
            citizenshipFront: verification.citizenshipFrontImage,
            citizenshipBack: verification.citizenshipBackImage,
            profileImage: verification.profileImage,
            selfieImage: verification.selfieImage,
          },
          createdAt: verification.createdAt,
        };
      });

      res.status(200).json({
        verifications: verificationsWithUserInfo,
      });
    } catch (error) {
      next(error);
    }
  }

  async approveVerification(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { providerId } = req.params;

      const provider = await ProviderProfile.findById(providerId);
      if (!provider) {
        throw new HttpError(404, 'Provider not found');
      }

      provider.verificationStatus = VERIFICATION_STATUS.VERIFIED;
      provider.verifiedAt = new Date();
      await provider.save();

      res.status(200).json({
        message: 'Provider verification approved successfully',
        provider: {
          id: provider._id.toString(),
          verificationStatus: provider.verificationStatus,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}
