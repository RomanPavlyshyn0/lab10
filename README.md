# GadgetHub — Lab 9 + Lab 10 (React + REST + Redux Cart)

## Run
1) Install:
```bash
npm i
```

2) Start:
```bash
npm start
```

## Backend (Lab 9)
Set `.env` (example is in `.env.example`):
- `REACT_APP_API_BASE_URL`
- `REACT_APP_PRODUCTS_PATH`

If backend is offline — UI uses fallback products (as in ProductsContext).

## Lab 10 (Redux Cart)
- Add to cart from Item page via Redux store
- Cart page uses useSelector/useDispatch
- Redux parts are in `src/redux/`
