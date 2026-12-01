import styles from './Feature.module.css'

function Feature({ data }) {

  const icons = import.meta.glob(
    '/src/assets/icons/*.png',
    {
      eager: true,
      query: '?url',
      import: 'default',
    }
  )

  const iconPath = icons[`/src/assets/icons/${data.icon}.png`]

  return (
    <div className={styles.ctFeature}>
        <img src={iconPath} alt={`${data.icon} icon`}/>
        <h5>{data.title}</h5>
        <p>{data.paragraph}</p>
    </div>
  )
}

export default Feature