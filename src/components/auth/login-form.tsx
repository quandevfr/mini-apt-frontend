// Libs
import z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import { ChartColumn, Eye, EyeOff, House, Zap } from 'lucide-react';
import { motion } from 'motion/react';

// Components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';
import { CustomLink } from '@/components/common/CustomLink';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';

// Others
import { cn } from '@/libs/utils';
import { useAppDispatch } from '@/store/hooks';
import { signIn } from '@/features/auth/authThunk';
import { PATHS } from '@/utils/constants/paths';
import MiniAptLogo from '@/assets/logo/miniapt-logo.svg';
import LoginBg from '@/assets/login-bg.png';
import { APP_VERSION } from '@/libs/version';

const signInSchema = z.object({
  email: z.email('Email không hợp lệ.'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự.'),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
  });

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const showDemoBox = true;

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const onSubmit = async (data: SignInFormValues) => {
    try {
      await dispatch(signIn(data)).unwrap();

      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className={cn('relative flex min-h-svh items-center justify-center p-4')}>
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* 1. Lõi sáng nhỏ, rõ ở góc trên - phải (nguồn flare) */}
          <div
            className={cn(
              'absolute -top-24 -right-24 h-[260px] w-[260px] rounded-full blur-[80px]',
              'bg-sky-200/50 dark:bg-sky-300/40'
            )}
          />
          {/* 2. Vầng hào quang rộng quanh nguồn (giữ từ code cũ, gộp #1 và #2) */}
          <div
            className={cn(
              'absolute -top-56 -right-56 h-[800px] w-[800px] rounded-full blur-[170px]',
              'bg-blue-400/25 dark:bg-blue-600/30'
            )}
          />
          {/* 3. Dải sáng chéo mềm: dày + blur để hòa vào nền, đuôi tắt dần trước khi tới card */}
          <div className="absolute -right-10 top-4 w-[38vw] origin-right -rotate-[26deg]">
            {/* Quầng rộng, rất nhạt */}
            <div
              className={cn(
                'absolute right-0 top-1/2 h-24 w-full -translate-y-1/2 blur-[40px]',
                'bg-gradient-to-l from-blue-400/20 via-blue-500/8 to-transparent',
                'dark:from-blue-500/25 dark:via-blue-600/10'
              )}
            />
            {/* Lõi sáng nhẹ, đuôi ngắn hơn quầng nên tắt dần tự nhiên */}
            <div
              className={cn(
                'absolute right-0 top-1/2 h-3 w-[65%] -translate-y-1/2 blur-[10px]',
                'bg-gradient-to-l from-sky-200/45 via-blue-400/12 to-transparent',
                'dark:from-sky-300/35 dark:via-blue-500/12'
              )}
            />
          </div>
          {/* 4. Tăng nhẹ từ /14 lên /22 để kính có màu để khúc xạ */}
          <div
            className={cn(
              'absolute top-[28%] left-[44%] h-[480px] w-[620px] rounded-full blur-[150px]',
              'bg-sky-300/10 dark:bg-blue-500/10'
            )}
          />
          {/* MỚI: quầng ló ra sau mép dưới-trái card, để cạnh kính bắt sáng */}
          <div
            className={cn(
              'absolute top-[62%] left-[26%] h-[260px] w-[300px] rounded-full blur-[110px]',
              'bg-sky-300/08 dark:bg-blue-400/08'
            )}
          />
          {/* 5. MỚI: các "ghost" nhỏ nằm trên đường chéo, chỉ ở góc dưới - trái (ngoài vùng card) */}
          <div
            className={cn(
              'absolute top-[82%] left-[14%] hidden h-14 w-14 rounded-full blur-[6px] sm:block',
              'bg-sky-300/20 dark:bg-blue-400/20'
            )}
          />
          <div
            className={cn(
              'absolute top-[91%] left-[7%] hidden h-24 w-24 rounded-full blur-[14px] sm:block',
              'bg-blue-400/12 dark:bg-sky-400/12'
            )}
          />
        </div>

        <Card
          className={cn(
            'w-full max-w-sm lg:max-w-4xl grid grid-cols-1 lg:grid-cols-2 place-items-center p-0 lg:p-4 gap-4 lg:rounded-[28px]',
            'backdrop-blur-xl backdrop-saturate-150',
            'border-white/60 bg-white/50',
            'shadow-[0_8px_40px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.7)]',
            'dark:border-white/8 dark:bg-white/1.5',
            'dark:shadow-[0_8px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(186,230,253,0.08),inset_-1px_0_0_rgba(186,230,253,0.04)]',
            'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit]',
            'before:bg-linear-to-bl before:from-sky-200/35 before:via-transparent before:via-40% before:to-transparent',
            'dark:before:from-sky-300/[0.035]'
          )}
        >
          <div className={cn('w-full h-full overflow-hidden relative rounded-xl hidden lg:block')}>
            <img
              src={LoginBg}
              alt="Login Bg"
              className={cn('absolute inset-0 w-full h-full object-cover')}
            />

            <div className={cn('relative z-10 flex h-full flex-col justify-end p-6')}>
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#f3f6ff]">
                Mọi căn phòng,
                <br />
                <span className={cn('text-[#7fa8ff]')}>trong một màn hình.</span>
              </h2>
              <p className="mb-[18px] mt-1.5 text-sm text-[#9fb0d6]">
                Quản lý chung cư mini gọn hơn, rõ hơn.
              </p>

              <ul className={cn('grid gap-2.5')}>
                <li className={cn('flex items-center gap-3 text-sm text-[#dbe5ff]')}>
                  <span
                    className={cn(
                      'grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[9px] border border-[#7fa8ff]/25 bg-[#5b8cff]/15'
                    )}
                  >
                    <House className={cn('size-4 text-[#7fa8ff]')} />
                  </span>
                  Quản lý phòng, người thuê và hợp đồng
                </li>

                <li className={cn('flex items-center gap-3 text-sm text-[#dbe5ff]')}>
                  <span
                    className={cn(
                      'grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[9px] border border-[#7fa8ff]/25 bg-[#5b8cff]/15'
                    )}
                  >
                    <Zap className={cn('size-4 text-[#7fa8ff]')} />
                  </span>
                  Ghi điện nước, lập hóa đơn tự động
                </li>

                <li className={cn('flex items-center gap-3 text-sm text-[#dbe5ff]')}>
                  <span
                    className={cn(
                      'grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[9px] border border-[#7fa8ff]/25 bg-[#5b8cff]/15'
                    )}
                  >
                    <ChartColumn className={cn('size-4 text-[#7fa8ff]')} />
                  </span>
                  Báo cáo doanh thu theo tháng
                </li>
              </ul>
            </div>
          </div>

          <div className={cn('w-full max-w-sm', !showDemoBox && 'lg:py-11')}>
            <CardHeader>
              <div className={cn('mb-4 font-semibold text-xl')}>
                <img src={MiniAptLogo} alt="Mini Apt" className={cn('')} />
              </div>
              <CardTitle className={cn('text-xl')}>Chào Mừng Quay Trở Lại!</CardTitle>
              <CardDescription>Đăng nhập với email của bạn để bắt đầu.</CardDescription>
            </CardHeader>

            <CardContent>
              <div className={cn('flex flex-col gap-5')}>
                {showDemoBox && (
                  <Alert
                    className={cn(
                      'border-blue-600 bg-blue-500/80 text-blue-950',
                      'dark:border-blue-500 dark:bg-blue-500/12 dark:text-blue-100'
                    )}
                  >
                    <AlertDescription>
                      <p>
                        Sử dụng{' '}
                        <span className={cn('font-semibold text-blue-700 dark:text-blue-300')}>
                          demoapt@gmail.com
                        </span>{' '}
                        với mật khẩu{' '}
                        <span className={cn('font-semibold text-blue-700 dark:text-blue-300')}>
                          @Miniapt
                        </span>
                      </p>
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                  <FieldSet disabled={isSubmitting}>
                    <FieldGroup className={cn('gap-4')}>
                      <Field>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input
                          id="email"
                          type="text"
                          placeholder="you@example.com"
                          {...register('email')}
                          tabIndex={1}
                        />
                        {errors.email && <FieldError>{errors.email.message}</FieldError>}
                      </Field>

                      <Field>
                        <FieldLabel htmlFor="password">Mật khẩu</FieldLabel>

                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            {...register('password')}
                            tabIndex={2}
                          />

                          <motion.div
                            whileTap={{ scale: 0.94 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                            className={cn(
                              'absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 rounded-md flex items-center justify-center cursor-pointer select-none',
                              'hover:bg-muted dark:hover:bg-muted/50 transition-all'
                            )}
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <Eye className={cn('size-4 text-muted-foreground')} />
                            ) : (
                              <EyeOff className={cn('size-4 text-muted-foreground')} />
                            )}
                          </motion.div>
                        </div>
                        {errors.password && <FieldError>{errors.password.message}</FieldError>}
                      </Field>

                      <Field>
                        <CustomLink
                          to={PATHS.AUTH.FORGOT_PASSWORD}
                          className={cn(
                            'w-fit! ml-auto text-muted-foreground text-sm transition-colors',
                            'hover:text-blue-300 hover:underline underline-offset-4'
                          )}
                        >
                          Quên mật khẩu?
                        </CustomLink>
                      </Field>

                      <Field>
                        <Button
                          type="submit"
                          className="w-full"
                          disabled={isSubmitting}
                          tabIndex={3}
                        >
                          {isSubmitting ? (
                            <>
                              <Spinner />
                              Đang đăng nhập...
                            </>
                          ) : (
                            'Đăng nhập'
                          )}
                        </Button>
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </form>

                <div className={cn('flex flex-col items-center justify-center gap-2')}>
                  <div className={cn('text-center text-sm')}>
                    Bạn gặp sự cố khi đăng nhập?{' '}
                    <span
                      className={cn(
                        'text-blue-400 cursor-pointer transition-colors duration-150',
                        'hover:text-blue-300 hover:underline underline-offset-4'
                      )}
                    >
                      Liên hệ bộ phận hỗ trợ
                    </span>
                  </div>

                  <div className={cn('text-muted-foreground text-center text-xs')}>
                    Version {APP_VERSION} &bull; Hệ thống vận hành nội bộ
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
    </>
  );
};
