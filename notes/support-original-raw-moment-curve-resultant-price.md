# Exact physical overlap factor and an early polynomial raw-moment graph receiver

**Unrestricted scalar eighth moment OPEN.** Fix a complete early physical four-root side and thereby its true score \(t\). The second side uses its actual two positive and two negative slots \(x,y;u,v\). This note gives the explicit overlap identity and a fifth-power receiver for an arbitrary bounded-degree *polynomial graph* forecasting its two raw moments on those original integer roots. It does not supply such a forecast or lift a modular fit. In particular, the coefficients must be chosen before the remaining true target roots are read.

For \(f(z)=z^3+\kappa z\) with fixed integral \(\kappa\), put
\[
 s=x+y-u-v,\qquad q=x^2+y^2-u^2-v^2,\qquad
 t=f(x)+f(y)-f(u)-f(v).
\]
A fixed general integral cubic \(P(X)=a_3X^3+a_2X^2+a_1X+a_0\) reduces to this case by the *fixed* integral affine root \(z=3a_3X+a_2\):
\[
  27a_3^2P(X)=z^3+3(3a_3a_1-a_2^2)z+\text{constant},\qquad
  s_z=3a_3s_X,\quad q_z=9a_3^2q_X+6a_3a_2s_X .
\]
The constant cancels under the true balanced signs. We work on the same sufficiently far one-sign tail, with genuine distinct raw roots and exact nonzero \(t\); the ordinary zero-score branch has \(Ln^4\) true octets by the original binary divisor bound on each four-side. All heights in the proof use only polynomial-size actual input data and a fixed degree. Write \(L=M^{o(1)}\).

## 1. Three literal identities, including the only would-be exceptional curve

Fix \(a=x\), write \(b=y,c=u,d=v\), \(H=b-c-d=s-a\), \(A_0=q-a^2\), \(B_0=t-f(a)\). Then
\[
  b^2-c^2-d^2=A_0,\qquad f(b)-f(c)-f(d)=B_0,
\]
and expansion of the binary sum of cubes gives
\[
  2B_0
     =3b(H^2+A_0)-H(H^2+3A_0-2\kappa).
\]
Consequently the following are exact physical identities:
\[
\begin{split}
 D_a&:=s^2-2as+q=2(b-c)(b-d),\\
 G_a(s)&:=2(t-f(a)-f(s-a))=3(c+d)D_a,\\
 3q^2+s^4+4\kappa s^2-4ts
   &=3D_aD_b=12(a-c)(a-d)(b-c)(b-d),\qquad
     D_b:=s^2-2bs+q .
\end{split}                                                     \tag{1}
\]
For the last identity, put \(S=x+y,T=u+v,d_1=x-y,d_2=u-v\). Then \(2q=s(S+T)+d_1^2-d_2^2\) and \(4t=S^3-T^3+3(Sd_1^2-Td_2^2)+4\kappa s\). Substitution gives four-thirds of the left side as
\[
 s^4-2s^2(d_1^2+d_2^2)+(d_1^2-d_2^2)^2
   =\prod_{\epsilon,\epsilon'\in\{\pm1\}}(s+\epsilon d_1+\epsilon'd_2),
\]
and these are twice the four genuine cross gaps. Thus \(D_a,D_b\) are nonzero on the private integer branch, and are units at any actual prime where the same four physical roots are raw-residue-injective. Equation (1) is not a formal diagonal replacement. For instance, with a fixed actual \(a\), the true pair \((s,q)\) and true score \(t\) determine \(c+d=G_a/(3D_a)\), then \(b,c,d\) up to order by the two residual sums. For a modular reading the same finite reconstruction works only where the actual intended unit gates and signed dictionary are present; this does not price the pair \((s,q)\).

## 2. A polynomial graph read after the complete other quartet

Suppose \(q=P(s)\) for a supplied real polynomial \(P\) of fixed bounded degree. This includes a horizontal forecast and every nonvertical affine line. The fixed-\(s\) vertical alternative is also paid: expose \(a\), so \(H=s-a\) is known and
\[
       (b-c)(b-d)(c+d)=(t-f(a)-f(s-a))/3 .
\]
The right side cannot be zero on the private one-sign tail, by the physical left side. Its signed divisors read the remaining raw roots up to \(L\). A bounded collection of supplied vertical levels is handled in the same way.

If the true graph values have at most \(\deg P+1\) distinct \(s\)'s, this vertical result suffices. Otherwise interpolate from \(\deg P+1\) distinct true pairs. The unique graph polynomial of that degree has rational coefficients of polynomial height by the integer Vandermonde system. Clearing its positive common denominator is legitimate for the following actual divisor argument; it is not a way to supply a forecast after reading its targets.

For each fixed actual \(a\), put
\[
       D_a(s)=s^2-2as+P(s),\qquad
       G_a(s)=2(t-f(a)-f(s-a)).
\]
When \(P\) is rational, replace \(D_a\) by its fixed denominator times this expression and multiply \(G_a\) by the same denominator. By (1), on a true target this **integer** \(D_a(s)\) divides the multiplied \(G_a(s)\), and does not vanish. If the two polynomials share a geometric root \(s\), then \(s\ne0\) (since \(G_a(0)=2t\ne0\)) and
\[
     a=\frac{s^2+P(s)}{2s},\qquad
     3P(s)^2+s^4+4\kappa s^2-4ts=0 .
\]
The latter is never the zero polynomial: if \(\deg P=2\) the leading real coefficient is \(1+3(\operatorname{lc}P)^2>0\); if its degree is smaller then the \(s^4\) survives, and if larger its own squared leading term survives. Thus only \(O_D(1)\) possible \(a\)'s have a shared root. Also \(D_a\) can be of degree zero at at most one \(a\) (when \(P\) cancels the fixed \(s^2\) term and then the specific linear one); include it in the same exception.

For a good actual \(a\) the integer resultant is nonzero and of polynomial height. The literal divisor \(D_a(s)\) divides the resultant by its Bézout identity, yielding \(L\) values of \(D_a(s)\), and for each there are \(O_D(1)\) possible \(s\)'s because \(D_a\) is nonconstant. Then (1) reads \(c+d\), \(b\), and \(c^2+d^2=b^2-A_0\); hence the true roots are reconstructed up to order. Each exceptional \(a\) can instead be paid by choosing \(b\) in at most \(n\) ways and completing the nonzero exact binary score sum on \(c,d\) on the original far tail. Therefore the complete target has \(Ln\) possibilities per genuine early quartet, yielding \(Ln^5\) total, and a menu of \(J\) such graphs costs \(LJ n^5\). For real prescribed polynomials, interpolation here is a coefficient-height device for an already forecast true solution set, not a new allowable forecast selection.

For a supplied arbitrary bounded-degree implicit equation \(\Gamma(s,q)=0\), identity (1) also describes the exact universal obstruction of the fixed-head elimination step, but the separate moving implicit-curve theorem and its full substitute-polynomial ledger are not a claim of this note.

[Exact physical and resultant regression](../experiments/check_raw_moment_polynomial_graph_resultant.js): 114,244 true raw identities, 68,640 distinct target fours, 384 graph-resultant charts including 96 constant-polynomial guards, and four deliberately geometric resultant exceptions, two of which use a true physical exceptional head with nonzero overlap divisor. The independently preserved broader implicit-curve derivation is [this immutable version](https://github.com/Su-long-ai/math/blob/d8183ccaf0f99c713288ebfc00d43b484938ec5d/notes/support-original-raw-moment-curve-resultant-price.md).
