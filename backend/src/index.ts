import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import myRoutes from './routes/myRoutes'

const app = new Koa();

// Middleware
app.use(bodyParser());

app.use(myRoutes.routes()).use(myRoutes.allowedMethods())

app.listen(3000, () => {
    console.log('Backend server running on http://localhost:3000');
});