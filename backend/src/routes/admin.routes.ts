import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();
const adminController = new AdminController();

router.post('/login', (req, res, next) => adminController.login(req, res, next));
router.post('/logout', requireAuth, (req, res, next) => adminController.logout(req, res, next));
router.get('/users', requireAuth, (req, res, next) => adminController.getUsers(req, res, next));
router.get('/providers', requireAuth, (req, res, next) => adminController.getProviders(req, res, next));
router.get('/reports', requireAuth, (req, res, next) => adminController.getReports(req, res, next));
router.get('/verifications', requireAuth, (req, res, next) => adminController.getVerifications(req, res, next));
router.patch('/verify/:providerId', requireAuth, (req, res, next) => adminController.approveVerification(req, res, next));

export default router;
