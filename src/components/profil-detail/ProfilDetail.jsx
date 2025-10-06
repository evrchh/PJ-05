import css from './ProfilDetail.module.css'

const ProfilDetail = () => {
    return (
        <div className={css.main}>
            <div className={css.sqr}></div>
            <div className={css.container}>
                <button className={css.btn}>Profil</button>
                <button className={css.btn}>Log Out</button>
            </div>
        </div>
    )
}

export default ProfilDetail