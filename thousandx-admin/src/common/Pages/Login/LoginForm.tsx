import React, { FC, useCallback, useState } from 'react';
import { Button, message, Modal } from 'antd';
import Form, {
  FormSchema,
  setValidationErrors,
} from '@sezenta/antd-schema-form';
import { useConnection } from '@sezenta/connection';
import { Link, useNavigate } from 'react-router-dom';
import queryString from 'querystring';

const schema: FormSchema = [
  {
    id: 'email',
    type: 'string',
    name: 'Email Address',
    options: {
      rules: [
        {
          required: true,
          message: 'Email is required',
        },
      ],
    },
  },
  {
    id: 'password',
    type: 'password',
    name: 'Password',
    options: {
      rules: [{ required: true, message: 'Password is required' }],
    },
  },
];

type Props = {
  onLoginSuccess: (user: any) => void;
};
// if (user.status === 'Incomplete') {
//   router.replace('/choose-preference');
// } else {
//   if (user.roles.includes(UserRole.Seller)) {
//     router.replace(`${environment.sellerUrl}/dashboard`);
//   } else {
//     router.replace('/');
//   }
// }
// <Link href="#" className="text-primary font-bold">
//   Forgot password?
// </Link>
export const LoginForm: FC<Props> = (props) => {
  const { onLoginSuccess } = props;
  const connection = useConnection();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const onFinish = useCallback(
    async (values: any) => {
      // const { email, password } = values;
      const email = values.email;
      const password = values.password;

      try {
        setLoading(true);
        const resp = await connection.post('/auth/login/admin', {
          email,
          password,
        });

        if (
          resp?.data?.challenge?.challengeId &&
          resp?.data?.challenge?.data?.userId
        ) {
          const otherOtpOptions =
            resp?.data?.challenge?.data?.otherOtpOptions[0];

          if (otherOtpOptions) {
            const queryParams = {
              challenge_id: resp.data.challenge.challengeId,
              user_id: resp.data.challenge.data.userId,
              other_otp_type: otherOtpOptions,
            };
            const queryData = queryString.stringify(queryParams);
            navigate(`/login-2fa?${queryData}`);
            message.success(
              `OTP Sent To Your ${
                otherOtpOptions === 'Email' ? 'Phone' : 'Email'
              }`
            );
          } else {
            const queryParams = {
              challenge_id: resp.data.challenge.challengeId,
              user_id: resp.data.challenge.data.userId,
            };
            const queryData = queryString.stringify(queryParams);
            navigate(`/login-2fa?${queryData}`);
            message.success('OTP Sent To Your Email');
          }
        }

        if (
          resp?.data?.tokens?.accessToken &&
          resp?.data?.tokens?.refreshToken
        ) {
          const user = connection.login(
            resp.data.tokens.accessToken,
            resp.data.tokens.refreshToken
          );

          onLoginSuccess(user);
        }
      } catch (error: any) {
        console.log(error);
        if (!setValidationErrors(form, { body: error.response.data })) {
          Modal.error({ title: 'Error', content: 'Login failed' });
        }
      } finally {
        setLoading(false);
      }
    },
    [connection, form, onLoginSuccess, navigate]
  );
  return (
    <Form layout="vertical" onFinish={onFinish} form={form}>
      <Form.Items schema={schema} />

      <div className="flex items-center justify-between">
        <Link to={'/forgot-password'}>
          <div className="text-xs text-gray">Forgot Password?</div>
        </Link>
        <Form.Item>
          <Button
            loading={loading}
            htmlType="submit"
            className="w-full"
            type="primary"
          >
            Login
          </Button>
        </Form.Item>
      </div>
    </Form>
  );
};
