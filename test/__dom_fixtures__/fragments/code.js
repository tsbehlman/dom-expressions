const multiStatic = (
  <>
    <div>First</div>
    <div>Last</div>
  </>
);

const multiExpression = (
  <>
    <div>First</div>
    {inserted}
    <div>Last</div>
    After
  </>
);

const singleExpression = <>{inserted}</>;

const firstStatic = (
  <>
    {inserted}
    <div />
  </>
);

const firstComponent = (
  <>
    <Component />
    <div />
  </>
);

const lastStatic = (
  <>
    <div />
    {inserted}
  </>
);

const lastComponent = (
  <>
    <div />
    <Component />
  </>
);
