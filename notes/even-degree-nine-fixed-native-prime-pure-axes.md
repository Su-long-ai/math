# Fixed-native-prime lifting also on the pure field axes

The
[all-amplitude fixed-prime theorem](even-degree-nine-all-amplitude-fixed-native-prime.md)
extends to either pure field axis \(A_0B_0=0\) of the actual
noncube chart, **without** an affine reciprocal hypothesis.
Here \(A_0,B_0\) are the coefficients for the root of \(R\)
in the pure cubic field, and not the chart coefficient \(a\).
On the axes \(k=0\), and either
\[
 R=u^3-h,\quad T=bu,\quad C=b^3h,
 \qquad\hbox{or}\qquad
 R=u^3-h,\quad T=au^2,\quad C=a^3h^2 .
\]
The nonzero exact \(C=L/\sigma^3\) and \(K=1/4\) have
the same normalizations as in the general proof.

For \(v_p(L)\equiv0\bmod3\), all steps of the fixed-prime
proof apply unchanged. Use \(+\infty\) for the valuation of
the missing field summand in the minimum \(\mu\).
The unramified nonsplit norm identity uses a single nonrational
residue-basis element in this case, and the normalized cubic
\(R_0=x^3-h_0\) is actually separable with \(h_0\) a unit.
The interpolation identity \(T_0(\alpha_i)=
\rho_i/(\sigma p^{3\mu})\) at the roots of \(R_0\)
still holds; it follows from the same exact surface identity.
Thus the double-residue branches are not even needed on the
axes in this unramified case.

The only new issue is when \(p>3\) ramifies in the actual
score cubeclass. Here \(H=v_p(h)\not\equiv0\bmod3\)
and \(v_p(R(u))=\min(3v_p(u),H)\) exactly.
The actual unit \(s=\sigma R(u)\) therefore gives
either the unsaturated case
\(v_p(\sigma)=-3v_p(u),\ 3v_p(u)<H\),
or the saturated case \(v_p(\sigma)=-H,\ 3v_p(u)>H\).
The unsaturated case is already counted by the unit derivative
of the normalized cubic, irrespective of the sign of \(v_p(u)\),
as in the
[all-scale ramified bound](even-degree-nine-regular-native-ramified-all-scales.md).

We exclude saturation directly. The exact \(C=L/\sigma^3\)
then has \(v_p(C)>3H\), since \(p\mid L\).
The displayed axis formulas force
\(v_p(a)>H/3,\ v_p(b)>2H/3\), regarding the missing
coefficient as having infinite valuation.
This same pair of inequalities was proved from the full
field relation in the mixed case.
They imply \(v_p(T(u)/R(u))>0\) at the actual saturated point,
so the unit condition on \(z/s=u+l+T/R\) requires
\(u+l\) to be a unit.

If \(H<0\) and \(v_p(l)<H/3\), this is impossible since
\(v_p(u)>H/3\). Otherwise scale the characteristic-zero
chart variable by an element of valuation \(H/3\).
The normalized \(h\) is a unit, while \(a,b,l,k,K\)
all reduce to zero: in particular the bounds on \(a,b\)
are strictly stronger than their weighted bounds
\(2H/3,H\) because \(H<0\).
Also \(v_p(l)>H/3\) by integrality of its valuation and
fractionality of \(H/3\).
So the monic reduction is
\(\bar P=x^3(x^3-\bar h)^2\),
with \(\bar R=x^3-\bar h,\ \bar Z=x\bar R\).
The residue zero can supply at most one degree to \(\bar V\);
at least one actual \(V\)-root \(v\) therefore reduces to a
nonzero simple root of \(R\), and has a matched exact \(R\)-root
\(r\) in the same residue disk.
Both \(R'\) and \(Z'\) are units there.
The exact double-root equations at \(v\) yield
\[
 v_p(Z(v)/R(v))=v_p(K)/2>0,\qquad
 v_p(C)=v_p(K)+3v_p(R(v)).
\]
They make \(v_p(Z(v))>v_p(C)/3=v_p(Z(r))\),
whereas Taylor with unit derivatives at \(r\) gives
\(v_p(Z(v)-Z(r))=v_p(v-r)=v_p(R(v))<v_p(C)/3\).
This is a contradiction.

If \(H>0\), then \(u\) is a nonunit, so \(l\) is a unit.
The
[integral saturated amplitude proof](even-degree-nine-regular-native-ramified-integral-chart.md#1-the-saturated-amplitude-is-impossible)
now applies verbatim **starting at the two strict depths**
\(v_p(a)>H/3,\ v_p(b)>2H/3\).
The adapted scale has simple \(\bar R=x^3-\bar h\) and
\(\bar Z=l\bar R\); regular \(t\) gives \(l^3+K\) a unit.
The matched-root calculation forces \(l^3=-4K=-1\),
hence \(t^2/s^2\equiv1\pmod p\). One of the actual signed
roots \((s\pm t)/2\) is then zero modulo \(p\), contrary to
unit derivative at the native prime. There is no case \(H=0\).

Thus all fixed regular native primes meet the same
\(O_\eta(M^\eta)\) count for either pure axis.
This argument also gives a direct short proof of the
negative-\(H\) saturated exclusion in the mixed case,
without using a negative-scale leading profile once the two
strict depth inequalities are known.
