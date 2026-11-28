import * as React from 'react';
import { Input as BaseInput } from '@mui/base/Input';
import { styled } from '@mui/material/styles';

const blue = {
    200: '#b6daff',
    400: '#3399FF',
    600: '#0072E5',
};

const grey = {
    200: '#DAE2ED',
    300: '#C7D0DD',
    700: '#434D5B',
    900: '#1C2025',
};

const InputElement = styled('input')(
    ({ theme }) => `
        /* mobile-first: estilos base valem para o celular */
        width: 100%;
        min-height: 44px; /* área de toque confortável */
        font-family: var(--font-geral, 'Rubik', sans-serif);
        font-size: 1rem; /* 16px: evita o zoom automático do iOS ao focar */
        font-weight: 400;
        line-height: 1.5;
        padding: 10px 14px;
        border-radius: 10px;
        color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
        background: ${theme.palette.mode === 'dark' ? grey[900] : '#fff'};
        border: 1px solid ${theme.palette.mode === 'dark' ? grey[700] : grey[200]};
        box-shadow: 0 2px 4px ${
            theme.palette.mode === 'dark' ? 'rgba(0,0,0, 0.5)' : 'rgba(0,0,0, 0.05)'
        };

        &:hover {
            border-color: ${blue[400]};
        }

        &:focus {
            border-color: ${blue[400]};
            box-shadow: 0 0 0 3px ${theme.palette.mode === 'dark' ? blue[600] : blue[200]};
        }

        &:focus-visible {
            outline: 0;
        }

        /* telas maiores: campo um pouco mais compacto */
        @media (min-width: 600px) {
            min-height: 40px;
            font-size: 0.95rem;
            padding: 8px 12px;
        }
    `,
);

const InputForms = React.forwardRef(function CampoInput(props, ref) {
    return <BaseInput slots={{ input: InputElement }} {...props} ref={ref} />;
});

export default InputForms;