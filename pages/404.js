import NextLink from 'next/link'
import { T } from '../lib/i18n'

const NotFound = () => (
  <div>
    <h1 className="page-title">
      <T en="Not found" zh="页面未找到" />
    </h1>
    <p className="page-lead">
      <T
        en="The page you're looking for was not found."
        zh="您要找的页面不存在。"
      />
    </p>
    <p className="linked">
      <NextLink href="/">
        ← <T en="Return to the home page" zh="返回首页" />
      </NextLink>
    </p>
  </div>
)

export default NotFound
