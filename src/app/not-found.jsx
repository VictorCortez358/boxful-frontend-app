import { Result, Button } from 'antd';
import Link from 'next/link';

export default function NotFound() {
    return (
        <Result
            status="404"
            title="404"
            subTitle="Lo sentimos, la página que buscas no existe."
            extra={
                <Link href="/auth/login">
                    <Button type="primary">Volver al inicio</Button>
                </Link>
            }
        />
    );
}
