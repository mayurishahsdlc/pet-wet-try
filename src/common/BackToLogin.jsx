import React from 'react';
import {useNavigate} from 'react-router-dom';

const BackToLogin = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="fixed bottom-[62px]">
        <p className="text-center text-textgray mt-8 text-sm font-medium">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-secondary cursor-pointer"
          >
            Sign In
          </span>
        </p>
      </div>
    </>
  )
}

export default BackToLogin;