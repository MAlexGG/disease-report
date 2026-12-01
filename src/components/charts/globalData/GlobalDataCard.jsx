import { formatNumber, formatThousands } from '../../../utils/formatNumber'
import styles from './GlobalDataCard.module.css'
import { useResponsive } from '../../../hooks/useResponsive'

function GlobalDataCard({ data }) {

    const { isMobile } = useResponsive();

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
    <div className={styles.ctCard}>
        <img src={iconPath} alt={`${data.icon} icon`} />
        <h6>{data.name}</h6>
        {
            isMobile ?
            <p>{formatThousands(data.data)}</p> :
            <p>{formatNumber(data.data)}</p>    
        }
    </div>
  )
}

export default GlobalDataCard