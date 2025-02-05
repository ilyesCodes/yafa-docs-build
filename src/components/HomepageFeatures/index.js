import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'متعدد الاستخدام',
    Svg: require('@site/static/img/open.svg').default,
    description: (
      <>
       هذا الثيم سهل التعلم والتنفيذ، ويمكن تطبيقه على العديد من المتاجر مثل الملابس وبطاقات الهدايا...
       إنها قابلة للتخصيص بشكل كبير مما يجعلها واحدة من أفضل الثيمات
      </>
    ),
  },
  {
    title: 'تصميم حديث',
    Svg: require('@site/static/img/gains.svg').default,
    description: (
      <>
         ويطبق هذا الثيم أحدث وأفضل التصميمات التي تتبع المعايير الحديثة لجذب المزيد من المستخدمين إلى المتاجر الإلكترونية
      </>
    ),
  },
  {
    title: 'مدعوم من أفضل فريق',
    Svg: require('@site/static/img/versitile.svg').default,
    description: (
      <>
تم تجميع هذا الأمر ودعمه بواسطة فريق متخصص يعرف معايير الصناعة ويهدف إلى تحقيق النجاح المتبادل
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
