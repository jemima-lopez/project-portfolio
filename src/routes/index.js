import { Router } from 'express';

const router = Router()

router.get('/', (req, res) => res.render('index', { title: 'Jemima López'}))

router.get('/about', (req, res) => res.render('about', { title: 'About me'}))

router.get('/contact', (req, res) => res.render('contact', { title: 'Contact me'}))

router.get('/projects', (req, res) => res.render('projects', { title: 'Projects'}))

export default router