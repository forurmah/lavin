import { useParams } from 'react-router'
import { PagePlaceholder } from '../components/PagePlaceholder'
import { isCategory, type Category as CategoryName } from '../types/product'
import NotFound from './NotFound'

const titles: Record<CategoryName, string> = {
  perfume: 'عطر',
  makeup: 'آرایشی',
  accessory: 'اکسسوری',
}

export default function Category() {
  const { category } = useParams()

  if (!isCategory(category)) return <NotFound />

  return <PagePlaceholder title={titles[category]} />
}
