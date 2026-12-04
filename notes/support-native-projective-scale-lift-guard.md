# Which exact-level digits break native scaling, and why complete lifts do not supply a mode

The [complete-native uniform bias](support-native-uniform-bias-and-centered-kernel.md) of the pure cubic uses \(t=0\) only in the field. Here is an exact arithmetic scale receiver for the common **nonzero integer** level, and a guard against inferring above-uniform linear phases merely from one formal higher congruence. The latter needs sparse physical lifts or a genuine stationary condition, neither supplied by the complete local model.

## 1. Projective data and the actual nonzero level read the scale

Take the actual row \(E=(x,y,u,v)\) with \(x\) a unit at a true \(q\mid t\), and for the pure cubic put \(\nu=v_q(t)\). Its normalized raw projective coordinates \((1,y/x,u/x,v/x)\) can be reduced modulo \(q^{\nu+1}\). Their cubic defect is exactly \(t/x^3\), since the original level \(t=x^3+v^3-y^3-u^3\ne0\) is exact. If \(s\) is that projective defect's digit at \(q^\nu\) then
\[
                        s\equiv (t/q^\nu)x^{-3}\pmod q .
\]
It is a unit. At the original inert primes \(q\equiv2\bmod3\), \(s\) and the exact \(t\) therefore read the **unique absolute scale \(x\bmod q\)**. Together with the true native ratios modulo \(q\), this reads the complete native row. No exact rational scaling of a physical positive row preserves its nonzero scalar level except scale \(1\). The receiver requires the extra projective digits, not merely knowing the actual native ratio vector at \(q\).

If an actual common-live subproduct from [the growing native bank](support-growing-small-prime-native-product.md) has \(\gg\sqrt{\log n}\) prime factors, one can require \(\nu\le C_0\) for a fixed sufficiently large \(C_0\) on a fixed positive fraction of them. Indeed \(\sum_{q\mid t} v_q(t)\log q\le \log|t|=O(\log n)\), while each bank prime has \(\log q\asymp\sqrt{\log n}\). This means bounded numbers of extra digits would suffice there **if one independently reads them on the actual stock**. Neither the growing-projector supplier nor mere \(q\mid t\) provides such readers.

There is a related distinction for nonpure \(f(X)=X^3+\kappa X\), at \(q\nmid\kappa\). For \(r=(1,y/x,u/x,v/x)\), let \(A\) and \(B\) be the projective cubic and linear defects, respectively. Native level zero gives \(x^3 A+\kappa x B=0\). On the [true vertically live chart](support-growing-small-prime-vertical-cut.md), \(B\ne0\) since \(x+v-y-u=0\bmod q\) is the common vertical gap equality. Thus \(A\ne0\) and the absolute scale satisfies \(x^2=-\kappa B/A\). It is already a bounded native menu from the ratios and requires no extra digit, unlike the pure case. This gives at most two choices at each true prime, or \(2^{\omega(R)}\) at a composite subproduct, with actual physical lifting only where the real mask allows it.

## 2. Complete short lifts preserve the entire projected zero-level measure

Fix any raw native row \(E_0\) of level zero with a unit derivative in at least one coordinate. For every prescribed next digit \(c\in\mathbb F_q\), the lifts \(E=E_0+qz\bmod q^2\) of level \(q c\bmod q^2\) satisfy one affine linear equation on the four native coordinates \(z\):
\[
                     \nabla T(E_0)\cdot z
                             = c-T(E_0)/q\pmod q,
\]
where \(T=f(x)+f(v)-f(y)-f(u)\) and on the right one uses a fixed integer representative \(E_0\). There are exactly \(q^3\) such lifts for **every** native base row and prescribed \(c\). For two rows these affine lift spaces are independent when completing the field operator. Consequently, if all completions are equally weighted and the observed \(H,V\) are still reduced modulo \(q\) on their native unit charts, the complete weighted raw base-row law is unchanged when prescribing even a nonzero \(t/q\bmod q\). The full homogeneity obstruction still applies to that projected law. This is not an assertion about true sparse integer lifts.

Even measuring a primitive higher-conductor phase does not by itself force it to be large. For fixed live raw base rows \(E_0,F_0\), write the gauge-removed genuine additive rational word \(H\) and the complete \(V\) on their unit chart. All Taylor expansions are legitimate modulo \(q^2\), since the denominators are units. If the additive frequency \(\xi\) is nonzero modulo \(q\), and a Mellin character on \((\mathbb Z/q^2\mathbb Z)^\times\) restricts to \(1+qw\mapsto e_q(\rho w)\) on the principal unit subgroup, its varying phase on the lifts has native linear form
\[
 \Big(\xi\nabla_E H+\rho\,\frac{\nabla_E V}{V}\Big)\cdot z_E+
 \Big(\xi\nabla_F H+\rho\,\frac{\nabla_F V}{V}\Big)\cdot z_F .
\]
The fixed base phase is irrelevant for this exact claim. On the two complete affine level-lift spaces the sum is **zero** unless each displayed covector is a scalar multiple of its own level gradient \(\nabla T\). Equivalently the phase must be stationary on both physical level tangents. This follows directly by additive orthogonality on each affine hyperplane, without any smoothness claim beyond one unit derivative. Different choices of legitimate separated additive gauges would change the displayed derivative by their own unary terms; the statement uses the indicated gauge-removed native \(H\) throughout. In particular a higher character on the complete lifter is not an unconditional same-weight positive selector.

[Exact regression](../experiments/support-native-projective-scale-lift-guard.js) uses the two genuine positive pure-cubic rows \((4,7,43,45),(6,61,112,118)\) with exact level \(t=11339=17\cdot23\cdot29\). At each of the three primes the projective extra digit reads the actual scale \(x=4\bmod q\). In the real \(h^{-}\) orientation, for the held genuine other row and the prescribed nonzero reversed level mod \(q^2\), the script enumerates \(q^3\) complete lifts of the first native row. Both the indicated primitive additive phase and the phase with designated nontrivial principal-unit Mellin factor have exactly \(q^2\) occurrences of each next digit. The first scale-detection statement uses the actual integer row; the uniform next-digit check concerns the complete short-lift model, not an assumed distribution of actual integer roots.

No phase transfer or original scalar bound is asserted here.
