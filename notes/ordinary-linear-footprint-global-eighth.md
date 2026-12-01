# The complete eighth moment from true pair-linear footprints

Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\), \(P(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\) fixed with \(a\ne0\), and \(F(\alpha)=\sum_{x\in A}w_xe(\alpha P(x))\) for arbitrary \(|w_x|\le1\). For any nonzero integers \(u,v\), including \(u,v\) depending on the input,
\[
 \boxed{\ \int_{\mathbb T}|F|^8
 \ll_{P,\eta} M^\eta n^4\,|uA+vA|.\ }                         \tag{1}
\]
In particular the full circle costs \(M^\eta n^4\min(|A-A|,|A+A|)\). This pays the fifth-power target when a single ordinary two-root linear footprint is subpower-close to \(n\), and gains the full fixed power \(\delta\) below \(n^6\) whenever one such footprint is \(\le n^{2-\delta}\). It does not force such a footprint for all \(A\). At critical height \(M\asymp n^2\) ordinary Sidon inputs may have both usual footprints of order \(n^2\).

## 1. Uniformly thin true signed records on a fixed linear marker

Divide \(u,v\) by their gcd without changing the footprint cardinality; assume coprime. If \(\max(|u|,|v|)>M\), every ordered pair has a distinct marker \(ux+vy\): different pairs with the same marker would differ by \((vj,-uj)\) for a nonzero integer \(j\), which would violate the root height. Then (1) follows from the cubic fourth moment and \(|F|\le n\). Hence it suffices to work with both coefficients \(\le M\). Let \(\varepsilon=-\operatorname{sgn}(uv)\). Assign genuine records
\[
  \ell=ux+vy,\qquad \omega=P(x)+\varepsilon P(y),\qquad
  z_{x,y}=w_x\begin{cases}w_y,&\varepsilon=+1,\\
                          \overline{w_y},&\varepsilon=-1.
          \end{cases}
\]
On a fixed marker line \((x,y)=(x_0+vj,y_0-uj)\), the score as a function of \(j\) has leading coefficient \(a(v^3-\varepsilon u^3)\ne0\). Thus each exact score has at most three lifts **inside each actual bank**. This handles the entire zero mode of that bank, including nontrivial equal scores.

For a true difference \(t\ne0\) of two actual record scores in the same bank, set \(x-z=vj,\ y-w=-uj\). Since \(j\ne0\) and \(P\) is integer-coefficient, \(j\mid t\). Put \(S=3a(x+z)+2b,\ T=3a(y+w)+2b,\ C=12ac-4b^2\). Exact completion of squares gives
\[
 vS^2-\varepsilon uT^2
   =12at/j-v(C+3a^2v^2j^2)+\varepsilon u(C+3a^2u^2j^2).        \tag{2}
\]
Indeed for two integer roots \(r,s\) one has
\[
 12a(P(r)-P(s))=(r-s)
 \big[(3a(r+s)+2b)^2+C+3a^2(r-s)^2\big].
\]
The left form in (2) is definite by choice of \(\varepsilon\), including negative slopes, and changing its sign if necessary yields \(mS^2+kT^2=N\) with \(m,k>0\). For each nonzero divisor \(j\) of \(t\), all these data have polynomial height in \(M\). If \(N\le0\), there is at most one integral pair, without any estimate for zero norm. If \(N>0\), map a solution to the algebraic integer \(mS+T\sqrt{-mk}\) in the imaginary quadratic field \(\mathbb Q(\sqrt{-mk})\). Its norm is \(mN\). There are at most \(\tau(mN)^2\) integral ideals of this norm by prime ideal factorization and at most six generators for each principal ideal by the uniform unit bound. This is \(M^{o(1)}\) uniformly in the actual coefficient heights. The map is injective, even when \(mk\) has a square factor. Each actual \(S,T,j\) determines all four roots by their sums and differences. Consequently every nonzero \(t\) has \(O_{P,\eta}(M^\eta)\) such actual records globally, **across all markers** for the one chosen \(u,v\). No primitive root or line occupancy is presumed.

## 2. Entire-circle conclusion without primes or dyadic estimates

Let \(U_\ell(\alpha)=\sum_{ux+vy=\ell} z_{x,y}e(\alpha\omega)\). Then \(\sum_\ell U_\ell=F^2\) or \(|F|^2\) according to \(\varepsilon\), with modulus in either case \(|F|^2\). If \(B=|uA+vA|\), pointwise
\[
 |F|^4\le B\sum_\ell |U_\ell|^2.
\]
Write \(C(t)\) for the Fourier coefficients of \(\sum_\ell|U_\ell|^2\). The exact lift calculation gives \(|C(t)|\ll M^\eta\) for \(t\ne0\); the score fiber bound of three gives \(|C(0)|\le3n^2\). The coefficients of \(|F|^4\) have total absolute mass at most \(n^4\), by expanding the actual four root slots. Its zero coefficient is \(O_{P,\eta}(M^\eta n^2)\): at nonzero binary difference \(P(x)-P(y)\) the divisor \(x-y\) fixes all but a quadratic equation; the zero binary difference has at most \(3n\) lifts for a cubic. Multiplying the pointwise inequality by the nonnegative \(|F|^4\) and integrating over the whole circle proves (1).

For the two usual directions there is also a fully elementary direct factorization, using the opposite sign convention to §1:
* Mark \(h=x-y\) and use \(P(x)-P(y)\). The \(h=0\) bank has only score zero and may be taken out of a normalized test at weight \(O(1/n)\). For \(h\ne0\), differences within that same bank are \(h(x-z)(3a(x+z)+3ah+2b)\) with \(x,z\) as the bottom endpoints.
* Mark \(s=x+y\) and use \(P(x)+P(y)\). Precisely
  \[
  P(x)+P(s-x)=as^3+bs^2+cs+2d-(3as+2b)x(s-x).
  \]
  For two such pair scores with first endpoints \(x,z\), their difference is
  \(-(3as+2b)(x-z)(s-x-z)\). At a nonzero \(t\), the first factor determines \(s\), then the other two determine \(x,z\). There is at most one exceptional \(s\) with \(3as+2b=0\); it has at most \(n\) true pair records, one score, and normalized weight \(O(1/n)\). In the unnormalized proof its zero-mode contribution is only \(O(n^2)\), so it may also be retained separately.
These factorizations allow repeated roots and score equalities; the nonzero filter is on the score difference, not on the four tuple positions.

## 3. Actual mixed-bank criterion

There is a useful normalized form when the true pair records are assigned to varying, possibly fractional banks, rather than a single common slope. Fix one \(\varepsilon=\pm1\) for the chosen true pair score. Suppose bank incidences carry nonnegative weights \(a_{i,R}\), for actual ordered pair \(R\in A^2\), with \(\sum_i a_{i,R}=1\) for **each** actual record. Put \(m_i=\sum_R a_{i,R}\), discard empty banks, and define
\[
 Z=\sum_i m_i^{-1}\sum_\omega
               \Big(\sum_{R:\omega(R)=\omega}a_{i,R}\Big)^2,\qquad
 \mathcal V=\sum_{t\ne0}
       \Big(\sum_i m_i^{-1}
          \sum_{R,R':\omega(R)-\omega(R')=t}a_{i,R}a_{i,R'}\Big)^2.
\]
The same true signed expansion and Cauchy give the uniform rigorous estimate
\[
                \int|F|^8\ll_{P,\eta} n^4(\mathcal V+M^\eta Z). \tag{3}
\]
To see it, write \(U_i\) for the actual weighted bank Fourier sums, then \(|F|^4\le n^2\sum_i |U_i|^2/m_i\). After subtracting **all** same-score pairs in each bank the resulting real signed polynomial has squared norm at most \(\mathcal V\), whereas the removed constant in absolute values is at most \(Z\). Multiply the pointwise bound by \(|F|^4\) and integrate, obtaining \(T_8\le n^2\sqrt{\mathcal V T_8}+M^\eta n^4Z\), and absorb. In particular, for a disjoint partition into \(B\) marker banks with \(\le3\) equal-score lifts in each and subpower **global** nonzero lifts, \(Z\le3B\) and \(\mathcal V\ll M^\eta B\). The latter uses
\(\sum_i m_i^{-2}\sum_{R,R'\in i}1=B\), not just the largest individual bank coefficient. Criterion (3) indicates the actual unclosed task for arbitrary \(A\): construct an incidence weighting with \(Z,\mathcal V\le M^\eta n\) or an independently verified smaller mixed error. Horizontal or vertical banks alone reuse the same true chord differences many times.

## 4. Relationship to primary sources

[Hughes–Wooley, Theorem 4.1 and (4.4)](https://arxiv.org/pdf/1911.12262#page=12) uses the ordinary four-root defect to give a factor \(O(M)\) times the same type of zero ordinary-defect divisor count; its displayed proof does not state (1). For the usual \(A\pm A\) bound, the within-bank factorization is already the type used there, and grouping by **two-root** ordinary sums or gaps in the pointwise Cauchy step gives the stronger support factor immediately. Thus the usual two-root case should be described as a direct refinement of the known argument, not a wholly unrelated restriction method. The variable-slope definite-sign construction above gives the full claimed coefficient-uniform extension. A search for the exact formulation did not identify it in a primary source, which is not a priority or novelty claim. The distinct two-prime heavy-mass inverse is in the companion note; neither result proves the general unrestricted endpoint.

## 5. Arbitrary complex weights and a smaller effective footprint

The complex weights \(w_x\) need not be bounded. In the notation of §1 let
\(d_\ell=\sum_{ux+vy=\ell}|w_xw_y|^2\) and \(S=\sum_\ell\sqrt{d_\ell}\). Then
\[
  \boxed{\displaystyle
  \int|F|^8\ll_{P,\eta} M^\eta\|w\|_2^4 S^2 .}               \tag{4}
\]
This includes the earlier \(B\,\|w\|_2^8\) by Cauchy, since \(\sum_\ell d_\ell=\|w\|_2^4\). For unweighted roots, (4) is \(M^\eta n^2(\sum_\ell\sqrt{m_\ell})^2\), with true pair occupancy \(m_\ell\). Empty or zero-weight banks are discarded.

Take the bank probability \(\pi_\ell=\sqrt{d_\ell}/S\). Then \(|F|^4\le\sum_\ell |U_\ell|^2/\pi_\ell\) by weighted Cauchy. Let \(G\) be the real signed polynomial obtained by removing the entire constant Fourier coefficient from that sum. The discarded constant is at most \(3\sum_\ell d_\ell/\pi_\ell=3S^2\) by the exact three-lift row bound. For nonzero \(t\) the globally divisor-thin actual lifts yield
\[
 \|G\|_2^2\ll M^\eta\sum_\ell \frac{d_\ell^2}{\pi_\ell^2}
          = M^\eta S^2\|w\|_2^4.
\]
Proof of this weighted step: at every nonzero \(t\) apply Cauchy to its finite set of actual ordered pair-pair lifts, with terms \(z_R\overline{z_{R'}}/\pi_\ell\). Then summing the squared individual magnitudes costs at most \(d_\ell^2/\pi_\ell^2\) on its bank. All true positions and phases remain the original ones. The weighted fourth moment is \(O(M^\eta\|w\|_2^4)\) by the same binary-divisor argument, with the zero difference bounded by \(3\sum|w_x|^2\) before squaring. Multiplication by \(|F|^4\), integration, and Cauchy give \(T_8\ll \sqrt{M^\eta S^2\|w\|_2^4 T_8}+M^\eta S^2\|w\|_2^4\); absorb this to prove (4). If the marker is injective due to a reduced coefficient exceeding \(M\), then \(S=(\sum_x |w_x|)^2\), and the weighted fourth moment times \(\|F\|_\infty^4\) proves the same assertion.
