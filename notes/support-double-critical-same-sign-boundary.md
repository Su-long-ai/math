# A same-sign boundary price for two true moment-dependent critical recuts

**Unrestricted scalar eighth moment OPEN.** This handles an actual part of the double-critical ideal left in [the two-boundary moment surface theorem](https://github.com/Su-long-ai/math/blob/a9cc3589/checkpoints/original-native-two-boundary-moment-surfaces.md). On a true private row \((a,b;c,d)\) put
\[
 t=f(a)+f(b)-f(c)-f(d)\ne0,\quad s=a+b-c-d,\quad
 q=a^2+b^2-c^2-d^2,\quad f(x)=x^3+\kappa x,
\]
\[
 K=3q^2+s^4+4\kappa s^2-4ts=12(a-c)(a-d)(b-c)(b-d),\quad
 u=f(a)-f(c),\ v=f(a)-f(d).
\]
The two forecast values \(u,v\) are the two literal recuts using the **same** actual head \(a\), and the same \(t,s,q,K\). Finite noninjective pairs \(f(c)=f(d)\) with \(c\ne d\) use the usual bounded quadratic-cost branch; hence assume \(u\ne v\).

Suppose **one and the same** forecast
\[
               P(Z,s,q)=D(s,q)Z(Z-t)+K[A(s,q)Z+B(s,q)]              \tag{1}
\]
vanishes at both actual \(Z=u,v\). Here \(A,B,D\) have fixed bounded degree and polynomial-height rational coefficients. The following are \(Ln\) fixed-layer prices even when the forecast is chosen after the complete true opposite quartet (but before the actual target head):
* \(A\) nonzero constant and \(D\not\equiv0\bmod K\), with \(D,B\) of arbitrary fixed degree.
* \(A\) nonzero affine, \(D,B\) of degree at most two. Common factors of all three coefficients are separately paid as genuine moment-plane curves.
* \(A\) a true quadratic graph \(q=r s^2+m s+b_0\), \(D,B\) of degree at most two, provided \(K/3\) on the graph is not a square over \(\mathbb Q(s)\); for pure cubes the square-graph case has an extra global exception payment stated below.

The case \(A=0\) reduces to a shared true nonzero diagonal or a paid plane curve, as explained below. The theorem is about actual simultaneous paired forecasts, not a positive supplier for a second forecast and not a claim about arbitrary second-degree surfaces with no such pair.

## 1. Two exact roots give a third boundary division

Subtract the two copies of (1) and use \(u-v\ne0\). Then \(D(u+v-t)=-KA\), and substituting back gives \(Duv=KB\). The latter may be divided by the **true nonzero** \((a-c)(a-d)\), obtaining
\[
 D\,Q(a,c)Q(a,d)=6B\,\mathcal D_a,\qquad Q(x,y)=x^2+xy+y^2+\kappa,\quad
                  \mathcal D_a=s^2-2as+q=2(b-c)(b-d).                \tag{2}
\]
No modular cancel is used. If \(D\equiv0\), both exact forecast equations force \(A=B=0\) at the row; any nonzero coefficient gives a moment-plane curve, already paid. If \(A\equiv0\), outside the plane curve \(D=0\) one has \(u+v=t\), so \(f(a)=f(b)\) and only the true finite noninjective or diagonal exceptions remain.

The key modulus is now the actual **same-sign** ordinary gap \(j=a-b\ne0\), not one of \(a-c,b-d\). At \(j=0\bmod j\), the other true pair has sum \(S\equiv2a-s\), second moment \(Q_{\rm pair}\equiv2a^2-q\), and score \(f(c)+f(d)\equiv2f(a)-t\). The exact binary formula \(2(f(c)+f(d))=3S Q_{\rm pair}-S^3+2\kappa S\) yields
\[
 F_a(s,q)=6sa^2-6(q+s^2)a-2\kappa s+3qs+s^3+2t\equiv0\pmod j,
 \qquad       2sF_a=3\mathcal D_a^2-K.                            \tag{3}
\]
Also \(j\mid KA\), from the subtraction and \(u+v-t=f(a)-f(b)\).

Let \(\mathcal N_a(s,q)\) be the ordinary symmetric polynomial for \(Q(a,c)Q(a,d)\) after substituting sum \(2a-s\) and product \(((2a-s)^2-2a^2+q)/2\). It has denominator at most four and is congruent to the true norm after multiplying by four. This and the exact (2) give a third modular equation
\[
                         j\mid 4D\mathcal N_a-24 B\mathcal D_a.     \tag{4}
\]
In particular the normalization by \((a-c)(a-d)\) was made as an integer equality before the actual modular boundary. If one instead tried to use \(Duv=KB\) unnormalized, its two sides both vanish on much of the critical quartic and the next argument fails.

It is enough that the system \(F_a=KA=4D\mathcal N_a-24B\mathcal D_a=0\) have no common affine solution over \(\overline{\mathbb Q(a)}\), with the one variable \(a\) now regarded as transcendental. Indeed this yields a polynomial-height nonzero scalar \(R(a)\in\mathbb Z[a]\) in the ideal of the cleared system over \(\mathbb Z[a,s,q]\): this is elementary because \(F_a=3(s-2a)q+H_a(s)\) and \(H_a(2a)=2t-4f(a)\ne0\) in \(\mathbb Q(a)\). Its quotient ring there is \(\mathbb Q(a)[s,1/(s-2a)]\): divide \(H_a(s)\) by \(s-2a\) to read an inverse of the latter directly from \(F_a\). Substituting the resulting rational \(q\), the two remaining numerator polynomials in \(s\) have gcd at most a power of \(s-2a\), by the no-common-zero statement. Equivalently their bounded-degree Euclidean combination is a unit in the localization. Substitute back, express the inverse via \(F_a\), and clear denominators in \(a\). Degrees remain bounded and the heights follow from the fixed-dimensional coefficient system by integer minors. Thus actual \(j\mid R(a)\). Boundedly many zeros of \(R\) are paid by exposing one more true root and the ordinary binary divisor gate; for every other actual \(a\), the divisor list fixes \(j\), then \(b\) and \(f(c)+f(d)\). If that binary score vanishes, the known pair \(a,b\) has nonzero fixed sum score \(t\), giving \(L\) such pairs across the entire layer and \(O(n)\) cancelling pairs. Thus the count is \(Ln\), not \(Ln\) times a freely chosen \(a\) in that exceptional branch. Coefficients in (1) are held fixed while using the indeterminate \(a\).

## 2. Why the common boundary is absent in the stated cases

On the \(K=0\) branch of (3), \(s\ne0\) since \(t\ne0\); \(\mathcal D_a=0\), \(q=2as-s^2\), and \(f(a)-f(a-s)=t\). Thus \((s,q)\) is generic on the true irreducible critical quartic (otherwise \(a\) would be algebraic over the constants). At these values \(\mathcal N_a=Q(a,a)Q(a,a-s)\) is nonzero: \(Q(a,a)=3a^2+\kappa\), and \(sQ(a,a-s)=t\ne0\). Therefore (4) fails if \(D\) is not divisible by \(K\). In particular every nonzero conic \(D\) has this property.

For the \(A=0\) branch, first strip a common \(A\) factor from \(A,B,D\) if present (the actual moment hits on \(A=0\) cost \(Ln\), by the [true moment-plane theorem](https://github.com/Su-long-ai/math/blob/2a829c84/checkpoints/original-native-late-moment-plane-curves.md)). If \(D\) vanishes identically on the remaining line or quadratic graph \(A=0\), then \(B\) does not, so (4) fails at its generic point where \(\mathcal D_a\ne0\).

Otherwise represent \(a=(s^2+q-\mathcal D_a)/(2s)\) whenever \(s\ne0\), and reduce \(\mathcal N_a=N_0(s,q)+N_1(s,q)\mathcal D_a\) over \(\mathcal D_a^2=K/3\). If the latter is a genuine quadratic extension over the function field of \(A=0\), the alleged equality \(D\mathcal N_a=6B\mathcal D_a\) would force \(DN_0=0\). The leading term below establishes \(N_0\ne0\) in our cases. A geometric common zero with generic base \(a\) suffices for this argument: its \(s\) (or \(q\) on a vertical line) is transcendental, and any vanishing rational equation on one root in an irreducible quadratic field vanishes in that field, not just after selecting a square root.

* On a nonvertical rational line \(q=m s+b_0\), \(K/3\) has leading coefficient \(1/3\) and hence is nonsquare over \(\mathbb Q(s)\). At \(s=\infty\) put \(\delta=\mathcal D_a/s^2\); then \(\delta^2\to1/3\), \(a/s=(1-\delta)/2+o(1)\). Direct reduction in the homogeneous norm gives \(\mathcal N_a/s^4\to7/12-\delta\), so \(N_0\) has nonzero leading coefficient.
* On a nonzero vertical line \(s=s_0\), \(K/3=q^2+\mathrm{const}\). If nonsquare, at \(q=\infty\) one branch has bounded \(a\) and \(\mathcal N_a=O(q^2)\), while the other has \(a\sim q/s_0\) and \(\mathcal N_a\sim 9q^4/s_0^4\). Their average is \(N_0\), nonzero. If square, the branch \(a=s_0/2\) is irrelevant to the generic base \(a\), and the other has \(a=(s_0^2+2q)/(2s_0)\) and \(\mathcal N_a\) of degree four. Since \(B,D\) are conics, \(D\mathcal N_a\) cannot equal \(6B\mathcal D_a\) of degree at most three when \(D\) is nonzero.
* On \(s=0\), (3) reads \(q=t/(3a)\). At \(a=\infty\), \(\mathcal N_a\) has leading \(9a^4\), while nonzero \(D(0,q)\) can vanish to order at most two as \(q\to0\). Thus its product has a pole, unlike \(B(0,q)\mathcal D_a=B(0,q)q\).
* On \(q=r s^2+m s+b_0\), if \(K/3\) is nonsquare then the same quadratic argument applies. The leading constant term of \(\mathcal N_a/s^4\) is
\[
                     \frac{(3r^2+1)(18r^2+15r+7)}{12}>0.
\]
This follows by putting \(q=r s^2\) in the degree-four part of the norm, \(a/s=(1+r-\delta)/2\), and reducing by \(\delta^2=r^2+1/3\).

In the square quadratic graph case there is an exact necessary level condition. Write \(K/3=(\sigma s^2+\tau s+\varepsilon b_0)^2\) on \(q=r s^2+m s+b_0\), where \(\varepsilon=\pm1\). Then \(m,b_0\ne0\) because \(t\ne0\), and comparison yields
\[
 \sigma^2-r^2=1/3,\quad \tau=rm/\sigma,\quad
             (m/\sigma)^3+4\kappa(m/\sigma)=4\varepsilon t.
\]
The last follows by combining the quadratic and linear coefficients using \(\sigma^2-r^2=1/3\). The rational \(m/\sigma\) is a root of a monic integral cubic, hence an integer and, modulo four, even. Thus \(t=2f(w)\) for some genuine integer \(w\) (not presumed in \(A\)). For pure cubes \(t=2w^3\) is paid globally: expose three actual source roots and use \(b^3-2w^3=\text{known}\), up to the appropriate signs; its homogeneous fixed cubic norm gives \(L\) pairs (the zero case has no private nonzero integer solution). This supplies only \(Ln^3\) actual source quartets, and since each exact opponent layer is \(Ln^2\), at most \(Ln^5\) original octets. For general \(\kappa\ne0\), this \(t=2f(w)\) alternative remains separate; if \(w\) actually belongs to a supplied list of size \(O(n)\), the number of exact levels already prices it, but no such list is inferred here.

## 3. Physical check and scope

The [exact regression](https://github.com/Su-long-ai/math/blob/7e0bb8eb696f24b2d04ea7bb8ce4da799f27f4eb/experiments/check_support_double_critical_same_sign_boundary.py) checks the actual equality of both forecasts on the eight-distinct-root layer \(t=176\), using \(\kappa=1,(a,b;c,d)=(9,2;7,6)\) and true opposite \((3,30;21,26)\); \(A\) varies affinely and \(B,D\) are fixed constants. It checks (2)–(4), the absence of a generic common locus by exact rational elimination, and the homogeneous leading norm reductions. It does not assert that the unrestricted positive stock meets this paired forecast.

The original weights cost no further projection factor: \(Ln\) per full opposite quartet gives \(Ln^5\) on the stated jointly forecast stock. The branch \(A\) of arbitrary higher-degree moment form, or arbitrary nonpure square quadratic graph with no early \(w\) list, remains open. None of this acquires a second recut after observing only one physical forecast.
