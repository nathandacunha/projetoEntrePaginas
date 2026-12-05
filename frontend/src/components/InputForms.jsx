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

const CampoInput = styled('input')(
    ({ theme }) => `
        width: 100%;
        min-height: 44px;
        font-family: var(--font-geral, 'Rubik', sans-serif);
        font-size: 1rem;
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

        @media (min-width: 600px) {
            min-height: 40px;
            font-size: 0.95rem;
            padding: 8px 12px;
        }
    `,
);

export default CampoInput;