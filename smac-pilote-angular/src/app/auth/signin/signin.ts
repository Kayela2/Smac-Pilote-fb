import {ChangeDetectionStrategy, ChangeDetectorRef, Component, DOCUMENT, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {NgOptimizedImage} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import { GlobalVariables } from '../../core/global.variables';
import { AuthRequest } from '../../core/models/app.request';
import { AuthResponse, Responses } from '../../core/models/app.responses';
import { AppRoutePaths } from '../../core/models/app.types';
import { AuthService } from '../../core/services/auth/auth.service';
import { UserService } from '../../core/services/user/user.service';

@Component({
    selector: 'app-signin',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        NgOptimizedImage
    ],
    templateUrl: './signin.html',
    styleUrl: './signin.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Signin implements OnInit {

    private router: Router = inject(Router);
    private authService = inject(AuthService);
    private userService = inject(UserService);
    private global = inject(GlobalVariables);
    private fb = inject(FormBuilder);
    private document: Document = inject(DOCUMENT);
    protected authForm!: FormGroup;

    ngOnInit(): void {
        this.authForm = this.fb.group({
            matricule: ['', Validators.required],
            password: ['', Validators.required]
        });
        this.setupPasswordToggle();
        this.setupLogin();
        this.setupModals();
    }

    setupPasswordToggle() {
        const togglePasswordBtn = this.document.getElementById('toggle-password');
        const passwordInput = this.document.getElementById('password') as HTMLInputElement;
        const eyeIcon = this.document.getElementById('eye-icon');
        const eyeOffIcon = this.document.getElementById('eye-off-icon');

        if (passwordInput && togglePasswordBtn && eyeIcon && eyeOffIcon) {
            passwordInput.addEventListener('input', () => {
                if (this.password?.value.length > 0) {
                    togglePasswordBtn.classList.remove('hidden');
                } else {
                    togglePasswordBtn.classList.add('hidden');
                }
            });
            togglePasswordBtn.addEventListener('click', () => {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';

                if (isPassword) {
                    eyeIcon.classList.add('hidden');
                    eyeOffIcon.classList.remove('hidden');
                } else {
                    eyeIcon.classList.remove('hidden');
                    eyeOffIcon.classList.add('hidden');
                }
            });
        }
    }

    setupLogin() {
        const loginForm = this.document.getElementById('login-form');
        const connectionLight = this.document.getElementById('connection-light');
        const loginBtn = this.document.getElementById('login-button');

        if (loginForm && loginBtn && connectionLight)
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const matricule = this.matricule?.value;
                const motDePasse = this.password?.value;

                if (matricule && motDePasse) {
                    // Afficher le loader dans le bouton
                    const originalText = loginBtn.innerHTML;
                    loginBtn.innerHTML = '<span class="btn-loader"></span>';
                    loginBtn.classList.add('btn-loading');

                    try {
                        const response = await this.authenticate({login: matricule, password: motDePasse})

                        if (response.type != 'SUCCESS') throw new Error('Identifiants invalides');

                        const data = response.data as AuthResponse;

                        sessionStorage.setItem('authToken', data.token);
                        sessionStorage.setItem('lastName', data.user.lastName);
                        sessionStorage.setItem('firstName', data.user.firstName);
                        sessionStorage.setItem('matricule', String(data.user.matricule));
                        sessionStorage.setItem('role', data.user.role);

                        this.global.userProfile = data.user;

                        this.userService.getUserPhoto(data.user.matricule).subscribe({
                            next: response => sessionStorage.setItem('profile-picture', response?.data?.profilePicture ?? null),
                            error: (err: HttpErrorResponse) => console.error('error: ', {status: err.status, message: err.message})
                        });
                        // window.userRole = {level: data.user.role};
                        // AppRouter.userRolePromise = Promise.resolve(window.userRole);

                        if (data.user.role === 'ADMIN' || 'Users') {
                            this.navigate('dashboard');
                        } else {
                            // AppRouter.navigate('/subscription'); période de souscription terminée depuis le 7/11/2025.
                            this.forcedLogout();
                            this.matricule.setValue("");
                            this.password.setValue("");

                            this.openModal(
                                'Souscription terminée',
                                `
                                    <div class="text-left">
                                        <p class="text-gray-700 leading-relaxed">
                                            La période de <strong>souscription en ligne au PEG SMAC 2025</strong> est <span class="text-red-600 font-bold">terminée</span>.<br><br>
                                            L'accès à la plateforme est désormais réservé aux <strong>administrateurs</strong>.
                                        </p>
                                    </div>
                                `
                            );

                        }
                    } catch (err) {
                        connectionLight.classList.remove('bg-gray-400', 'bg-green-500');
                        connectionLight.classList.add('bg-red-500');
                        connectionLight.setAttribute('title', 'Erreur de connexion');
                        this.openModal('Erreur de connexion', "Matricule ou mot de passe incorrect. Veuillez réessayer.");
                    } finally {
                        loginBtn.innerHTML = originalText;
                        loginBtn.classList.remove('btn-loading');
                    }
                } else {
                    connectionLight.classList.remove('bg-gray-400', 'bg-green-500');
                    connectionLight.classList.add('bg-red-500');
                    connectionLight.setAttribute('title', 'Erreur de connexion');
                    this.openModal('Champs requis', 'Veuillez renseigner votre matricule et votre mot de passe pour continuer.');
                }
            });
    }

    setupModals() {
        const supportModal = this.document.getElementById('support-modal');
        const closeModalBtn = this.document.getElementById('close-modal');
        const forgotPasswordLink = this.document.getElementById('forgot-password');
        const connectionIssueLink = this.document.getElementById('connection-issue');

        if (supportModal && closeModalBtn && forgotPasswordLink && connectionIssueLink) {
            const closeModal = () => {
                supportModal.classList.add('hidden');
            };

            forgotPasswordLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal(
                    'Récupération de mot de passe',
                    "Votre matricule et votre mot de passe figurent sur le document qui vous a été envoyé à votre domicile par courrier. Merci de consulter ce document pour retrouver ces informations nécessaires à votre connexion."
                );
            });

            connectionIssueLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal(
                    'Aide à la connexion',
                    "Si vous rencontrez des difficultés pour vous connecter, veuillez contacter la GRH de votre agence SMAC ou par email à <a href=\"mailto:RH@smac-sa.com\" class=\"text-blue-600 underline\">RH@smac-sa.com</a>."
                );
            });

            closeModalBtn.addEventListener('click', closeModal);

            supportModal.addEventListener('click', (e) => {
                if (e.target === supportModal) {
                    closeModal();
                }
            });
        }
    }

    forcedLogout() {
        sessionStorage.clear();
        // window.userRole = null;
        // AppRouter.navigate("/"); on néttoye le formulaire nous même !
    }

    openModal(title: string, message: string) {
        const modalTitle = this.document.getElementById('modal-title');
        const modalMessage = this.document.getElementById('modal-message');
        const supportModal = this.document.getElementById('support-modal');

        if (modalTitle && modalMessage && supportModal) {
            modalTitle.textContent = title;
            modalMessage.innerHTML = message;
            supportModal.classList.remove('hidden');
        }
    }

    forceLogout() {
        sessionStorage.clear();
        this.navigate('/');
    }

    async cleanup() {
        document.body.style = '';
    }

    navigate(path: AppRoutePaths): void {
        this.router.navigate([`/${path}`]).then(r => console.log('path: ', path, 'navigated', r));
    }

    get matricule() {
        return this.authForm.get('matricule')
    }

    get password() {
        return this.authForm.get('password')
    }

    async authenticate(authRequest: AuthRequest): Promise<Responses> {
        return firstValueFrom(this.authService.authenticate(authRequest));
    }
}
