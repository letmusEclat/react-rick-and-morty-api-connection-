import { usePerfil } from '../context/PerfilContext';

export default function Profile() {
    const { perfil } = usePerfil();

    return (
        <>
            <h1>{perfil.name}</h1>
            <img
                className="avatar"
                src={perfil.imageUrl}
                alt={`Foto de ${perfil.name}`}
                style={{
                    width: perfil.imageSize,
                    height: perfil.imageSize
                }}
            />
        </>
    );
}