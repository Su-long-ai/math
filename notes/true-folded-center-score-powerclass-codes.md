# Exact center-score power-class codes for the true folded fourth mean

A single genuine \(m\)-power class of a corrected center score is enough to give a near-target thin completion after a fixed actual folded score. It does **not** need a large square-root pitch, popular ordinary lengths, or a short simultaneous list of the ordinary and norm defects. In particular the equal-center-cubeclass across two true folds is removed at the full fourth benchmark under the usual small-parameter margins. The unrestricted off-class mass is not bounded here.

Use the [true folded-square data](true-rectangle-diagonal-center-norm-and-gcd.md): the four distinct actual roots \(a,b,c,d\) have original ordinary matches \(p\mid b-a,d-c\) and \(q\mid c-a,d-b\), in an actual named bank \(p,q,i,j\). Put
\[
 A=a+d,\quad B=b+c,\quad w=A-B\ne0,\quad s=d-a,\quad t=b-c,\qquad
 D=f(a)+f(d)-f(b)-f(c)\ne0 .
\]
On the common sign piece for \(f(X)=X^3+kX\), write the three genuinely different labels
\[
 L=A^3-B^3,\qquad C=\Phi_k(A)-\Phi_k(B)=L+4kw,\qquad
 N=3As^2-3Bt^2,\qquad 4D=C+N ,
\]
where \(\Phi_k(X)=X^3+4kX\). Keep the nonzero center-norm sector \(N\ne0\); its complement, as well as the fixed score \(D=0\), was already paid at the same benchmark. Assume native distinct \(q\)-derivative rows, so \(q\nmid B,A\) since \(A\equiv B\bmod q\). Coefficient heights of \(k\) and normalized roots may be polynomial rather than fixed for the first theorem below.

For \(m\ge2\) and a nonzero integer \(z\), use its **signed \(m\)-free core**
\[
 d_m(z)=\operatorname{sgn}(z)\prod_{\ell}\ell^{\,v_\ell(z)\bmod m}.
\]
Thus \(z=d_m(z)y^m\) with a positive integer \(y\). For odd \(m\) the usual rational power class may identify opposite signs; this is at most two signed labels.

## 1. One actual corrected center-score class pins an Eisenstein form

Fix a named bank, its **actual** nonzero score \(D\), and one prescribed \(d=d_m(L)\). Let \(m\ge3\) be fixed. The number of folded squares in this true fibre is
\[
 \boxed{\ O_{m,\eta}\!\left(M^\eta\left[1+(M/(P Q))^{1/m}\right]\right).\ } \tag{1}
\]
If \(q\nmid d\), the quantity \((M/(P Q))^{1/m}\) in (1) improves to \((M/P)^{1/m}/Q\); if \(q^m\) exceeds the physical height of \(w\), that branch is empty. If \(v_q(d)=e\ge1\), one can use \((M/(P Q^e))^{1/m}\). The \(q\)-free version holds also for \(m=2\).

**Separate the primitive factors.** Let \(g=\gcd(|A|,|B|)>0\); it divides \(4D\) by the two true labels \(C,N\), and is a divisor-size menu. Write \(A=gI,B=gJ\), \(u=I-J\ne0\), and \(F=I^2+IJ+J^2>0\). Then
\[
 L=g^3uF,\qquad \gcd(I,J)=1,\qquad \gcd(u,F)\mid3 .
\]
The last property follows from \(F\equiv3J^2\bmod u\). Given \(g,d\), the \(m\)-free cores \(d_u,d_F\) of \(u,F\) are therefore supported on the primes of \(3gd\); there are \(M^{o(1)}\) possibilities, allowing each bounded residue exponent. This does not bound or enumerate unrelated full prime exponents. The true \(q\)-unit condition gives \(q\nmid gF\) and \(q\mid u\). If \(q\nmid d\), the power part of \(u=d_u z^m\) must be divisible by \(q\); if \(q\mid d\) with exponent \(e\), the core \(d_u\) contains \(q^e\). The independent actual old condition \(p\mid w=g d_u z^m\) either places \(p\) in \(g d_u\), shrinking the real size of \(z\) by \(p^{1/m}\), or forces \(p\mid z\). Since \(p\ne q\), these savings multiply. Using \(|u|\ll M/g\) gives the bounds in (1) for the number of actual \(u\)'s, per divisor-sized set of cores.

**Fixed primitive difference and \(F\)-class.** For \(m=2\) the identity \(4F=u^2+3(I+J)^2\) gives the nonzero binary norm \(4d_F y^2-3(I+J)^2=u^2\), divisor-thin at the true polynomial heights. For \(m\ge3\), work in the Euclidean Eisenstein integers \(\mathbb Z[\omega]\), \(\omega^2+\omega+1=0\). The element \(\zeta=I-J\omega\) has norm \(F\), and \((\zeta,\bar\zeta)\) can share a prime only above 3: any other common prime would divide \(J(\bar\omega-\omega)\), hence both coefficients, in contradiction to primitivity. An inert rational prime likewise cannot divide \(\zeta\). At each split prime contributing to the core \(d_F\), choose the one conjugate that divides \(\zeta\), and reduce its exponent modulo \(m\); all other exponents are divisible by \(m\), aside from the similarly reduced single prime above 3. Units give only six choices. It follows that
\[
             \zeta=\gamma(X+Y\omega)^m,\qquad X,Y\in\mathbb Z,
\]
with \(M^{o(1)}\) possible \(\gamma\)'s for the known \(d_F\). This use of unique factorization is on the primitive pair \((I,J)\), not on the original centers before dividing by \(g\).

Let \(\Lambda(X+Y\omega)=X+Y\), so \(\Lambda(\zeta)=I-J=u\ne0\). The binary form \(\Lambda(\gamma(X+Y\omega)^m)\) is integral, and over the quadratic field it is a linear combination of \((X+Y\omega)^m\) and \((X+Y\bar\omega)^m\) with **both** coefficients nonzero. In fact \(\Lambda(\zeta)=\operatorname{Tr}(-\omega\zeta)\), so the two coefficients are \(-\omega\gamma\) and its conjugate. These two independent linear forms show there are exactly \(m\) distinct projective factors. Thus [Evertse--Győry, §4 Theorem 6](https://ir.cwi.nl/pub/1828/1828D.pdf#page=6) applies even if the integral form is reducible. The bound depends only on fixed \(m\), a splitting degree at most \(m!\), and exponentially on \(\omega(|u|)\), not on the coefficients. It gives \(M^\eta\) solutions at the fixed true nonzero \(u\). This fixes \((A,B)\), and then the real \(N=4D-\Phi_k(A)+\Phi_k(B)\ne0\) and the nonzero binary center norm recover \((s,t)\) and the four actual roots in divisor-many ways. The linear term in \(f\) was removed from the **tag** \(L\), not from the actual score \(D\) used throughout.

## 2. Exact fourth cuts and absolute transport of a class comparison

A first actual folded square, including both complete chords in its named bank, has raw budget \(W^2\) with \(W\ll M^\eta n^2/(P^2 Q)\). Its score \(D\) is known. If each first square is given at most \(J_0\) possible signed \(m\)-free cores for its partner's actual \(L\), (1) gives the upper
\[
 M^\eta J_0\frac{n^4}{P Q}\left[1+(M/(P Q))^{1/m}\right]             \tag{2}
\]
after summing the \(O(P^3Q)\) bank labels. This covers the case where the partner's core equals the first square's, or the support of that partner core lies in the primes of a known nonzero polynomial-height integer attached to the first actual square, with arbitrary residue exponents (divisor-size list). At the genuine fourth benchmark \(B_4=n^{6+2\delta}/(P^5Q^4)\), \(M\asymp n^2,P=n^a,Q=n^{1/2+\beta}\), the \(m=3\) ratio in (2) is \(M^\eta J_0 n^{(11a+8\beta)/3-2\delta}\) up to a constant. Thus the same genuine corrected cubeclass is a strict target prune at small parameters; for \(m\ge4\) there is the further real power margin \(1/2-3/(2m)\) before \(a,\beta,\delta\) corrections. On the \(q\)-free \(m=2\) branch the ratio is at most \(M^\eta J_0 n^{(7/2)a+2\beta-2\delta}\). Neither range requires the tag itself to be small.

For an **absolute phase version** of the equal-class comparison, define \(H_e(\alpha)\) at each named bank as the Fourier polynomial of its actual marked folded squares of corrected core \(e\), with frequency equal to their real \(D\). Then the sum \(\sum_e |H_e(\alpha)|^2\) is nonnegative, and its full integral is exactly the sum of class-diagonal coefficient energies. It is bounded by the fixed-score, fixed-class cap (1) times the total true folded-square mass \(O(M^\eta n^4/(P Q))\). In particular the same positive majorant controls the integral on arbitrary measurable adaptive prime/phase masks. More generally, if an allowed graph of core pairs has both incoming and outgoing degrees \(\le J_0\), the sum of \(|H_e H_{e'}|\) over its edges is pointwise at most \(J_0\sum_e |H_e|^2\). This phase argument does not cover an arbitrary menu depending on the whole exposed first square, for which (2) is an exact tuple count only. It is a subtraction from the genuine folded Fourier expansion, not a pointwise relabelling of individual signed aliases.

## 3. Two-core words with an automatic native digit

Here assume all true native \(q\)-contacts have exact ordinary depth one. Always \(q\mid L,C,N\), and the two labels \(L,N\) cannot **both** be divisible by \(q^2\), even for a nonzero \(k\) with critical \(\Phi'_k(B)\). Indeed \(L=w(A^2+AB+B^2)\) with \(q\nmid A^2+AB+B^2\); if \(q^2\mid L\) then \(q^2\mid w\) and also \(q^2\mid C\). If \(q^2\mid N\) as well, the norm formula and \(q\nmid B(s+t)\) yield \(s\equiv t\bmod q^2\), using \(s\equiv t\bmod q\) and \(q\nmid b-c\). Then \((s-t-w)/2=c-a\) is a genuine old \(q\)-gap divisible by \(q^2\), contradiction. Thus at least one \(q\)-valuation in the actual pair \((L,N)\) equals one. If \(q^2\mid D\), then \(L\) in particular has exact \(q\)-depth one.

On the **regular uncorrected axis** \(q\nmid\Phi'_k(B)\) the same holds for the exact complementary pair \((C,N)\), because \(C/w\equiv\Phi_k'(B)\bmod q\). If \(q^2\mid D\), both have exact depth one by \(C+N=4D\). The exact same statement holds at the old \(p\)-axis whenever its two true \(p\)-rows are distinct up to sign, its contacts have exact depth one, and \(p\nmid\Phi'_k(B)\); replace \(s-t\) by \(s+t\), using \(s\equiv-t\bmod p\). Pure cubes have the derivative-unit condition whenever the rows are distinct up to sign. No such regularity is inferred on a generic \(p\)-axis.

For fixed \(D\ne0\) and two named signed \(m\)-free parts of \(N,C\), the nonzero right-side equation
\[
                    d_m(N)x^m+d_m(C)y^m=4D
\]
is divisor-thin by the same uniform binary norm for \(m=2\) or the same decomposable-form theorem for \(m\ge3\). Then the original \(D,N\) give divisor-many true folds, by the [joint exact control](true-rectangle-diagonal-center-norm-and-gcd.md#4-true-nonzero-center-norm-windows-and-exact-menus). For \(m\)-free cores of bounded absolute sizes \(U,V\), each regular native axis \(\pi\) forces its label into at least one of the two cores, or both if \(\pi^2\mid D\). The number of candidate pairs is consequently
\[
 \ll \frac{UV}{\prod_{\pi\ {\rm regular}}\pi^{1+\boldsymbol 1_{\pi^2\mid D}}}.
\]
There are at most four choices of which core receives which forced prime. If a core bound is too low in a chosen assignment there are simply no choices. In the ordinary critical \(q\)-axis this extends the usable product \(UV\) from near \(n^{1/2}\) to near \(n\), or near \(n^{3/2}\) when \(q^2\mid D\), with the explicit \(P,Q,\delta\) losses from \(n^4/(P Q)\) versus \(B_4\). Use the uncorrected \(C\) in this **two-tag binomial norm**: for \(L\) the exact sum with \(N\) has a further unknown \(4kw\) and one cannot apply this binomial argument directly. The one-tag theorem treats \(L\) instead and requires no simultaneous second core.

No assertion that the true residual has a short list of these actual cores, or that first and second fold classes are generally equal, is made. The construction gives a real nonzero exact fibre control and a way to exclude matched words, not a bound on arbitrary off-class mass.


[Exact finite regression](../experiments/true_folded_center_score_powerclass_checks.py) checks the Eisenstein norm/trace forms and the native valuation word, including a genuinely singular \(\Phi'_k(B)\) example where the two uncorrected tags are both deep but the corrected tag is not. It also exhibits two eight-distinct pure-cubic native folds in the **same** \(p,q,i,j\) bank with equal nonzero \(D\) and genuinely different corrected scores \(L'=8L\). Both norms are nonzero, all original matches are depth one, and the exact public ordinary-pair, square-pair, and represented-positive-triple exclusions hold. The fixture proves nonemptiness of the comparison, not an energy lower.
