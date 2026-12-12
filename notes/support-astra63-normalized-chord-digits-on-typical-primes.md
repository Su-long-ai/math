# Actual normalized chords at a typical prime, and short digit-menu pricing

**Proved conditional stock and receiver.** Suppose \(X\subset[-M,M]\cap\mathbf Z\) has \(n\) roots, \(M=n^{O(1)}\), with ordinary raw additive energy \(E_{\rm raw}(X)=n^{2+o(1)}\). Let \(S=f(X)\) for a fixed integral cubic \(f\), and assume every fixed positive fold satisfies \(|kS|\le n^{2+o(1)}\). In particular \(Y=2S\) has \(n^{2+o(1)}\) actual scores by the [scalar fourth moment](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md). The [true raw rectangle receiver](https://github.com/Su-long-ai/math/blob/26f2ccafb3a530966a05789d510e8521d48a3ffe/notes/support-astra63-raw-rectangles-ruled-out-on-the-score-model.md) supplies the raw energy hypothesis for an actual low-fold near-sixth core after its elementary exceptions. In particular we may discard the bounded exceptional roots of \(f\) so that the score map is injective; the finitely many exceptional equal scores can also be counted separately.

For a true prime \(p\asymp n^\beta\), \(0<\beta<1\), use only ordered distinct roots with \(p\mid x-y\), and attach the actual integer coordinates
\[
        h=\frac{x-y}{p},\qquad d=\frac{f(x)-f(y)}p .
\]
No modular record or replacement root is used in the ledger.

## 1. Almost every \(p\) has both normalized stocks at their true scale

Writing \(r_X(u)=\#\{(x,y)\in X^2:x-y=u\}\), Cauchy on raw \(p\)-classes gives
\[
           R_p:=\sum_{0\ne u:\ p\mid u}r_X(u)\ \ge n^2/p-n.
\]
Any polynomial-height nonzero \(u\) has only \(O_{\beta,C}(1)\) prime divisors in this dyad, so \(\sum_{p\asymp n^\beta}E_p\ll E_{\rm raw}(X)\), where \(E_p=\sum_{0\ne u:\ p\mid u}r_X(u)^2\). Thus for almost all such primes, \(E_p\le n^{2-\beta+o(1)}\), and Cauchy gives at least \(n^{2-\beta-o(1)}\) different true \(h\)'s. Also \(R_p\le E_p\). Nonzero cubic chord repetitions are \(M^{o(1)}\) by factoring \(f(x)-f(y)=(x-y)Q(x,y)\) and then solving the actual quadratic in \(y\) for each divisor \(x-y\). Therefore the set \(\mathcal C_p\) of actual \(d\)'s has \(n^{2-\beta+o(1)}\) members as well.

Every fixed signed fold of \(\mathcal C_p\), multiplied back by \(p\), is contained in \((kY-kY)\cap p\mathbf Z\) for a fixed \(k\). Add representatives of \(Y\bmod p\) to that set. The [typical prime-power theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) gives \(|Y\bmod p|=p\,n^{-o(1)}\), so the true host of every such normalized fixed fold has size at most \(n^{2-\beta+o(1)}\). If \(\beta\ge2/3\), the \(p^3\)-version also gives
\[
              |(\ell\mathcal C_p-\ell\mathcal C_p)\cap p^2\mathbf Z|
                         \le n^{o(1)} \qquad(\ell\text{ fixed}).             \tag{1}
\]
These conclusions apply at the very same primes by intersection of full-density subfamilies. In particular at \(M=n^{2+o(1)}\), \(\beta=2/3\), the h-readings are nearly full in their actual interval of length \(O(M/p)\), and the d-readings project nearly fully modulo \(p^2\). The graph joining the two readings still need not have small doubling as a subset of \(\mathbb Z^2\); both marginals having that property would not prove the corresponding claim for the graph.

For completeness, any fixed nonzero real polynomial \(P\) of bounded degree in \((h,d)\) catches only \(O_{\deg P}(n)\) actual ordered pairs even without the raw \(p\)-condition. Its pullback under \((x,y)\mapsto ((x-y)/p,(f(x)-f(y))/p)\) is not identically zero because this polynomial map has generically nonzero Jacobian, proportional to \(f'(x)-f'(y)\). Schwarz–Zippel on the actual Cartesian set proves the claim. The stronger estimate \(M^{o(1)}\) for a nonvertical affine **line** (with at least two actual integer points) follows by clearing its polynomial-height rational coefficients: a nonzero intercept forces \(x-y\) to divide that fixed integer, and a zero intercept fixes the quadratic norm \(Q(x,y)\). After an integral fixed shift and scaling this is a positive-definite form proportional to \(u^2+3v^2\) up to a constant, so the Eisenstein divisor bound applies.

## 2. Two actual digit receivers

Use \(a=h\bmod p\). If one has raw \(p^2\)-injectivity on the active roots, \(a\ne0\) at every nontrivial marked chord. Let \(B\) be the maximum raw class occupancy modulo \(p\). For any first-digit rule
\[
                 d\bmod p\in\Phi(a), \qquad |\Phi(a)|\le J,
\]
the number of actual captured pairs is \(O(JpB)\). In fact Taylor expansion gives \(d\equiv a f'(y)\pmod p\). Each permitted value selects at most two raw residue classes for \(y\) for all sufficiently large \(p\); for each actual \(y\) therein, \(x\equiv y+pa\pmod{p^2}\) has at most one actual lift. This is valid for arbitrary rules \(\Phi\), not merely polynomial ones. It requires the stated injection, or an explicit separate payment of aliased pairs.

In the low-fold situation with (1), **no raw \(p^2\)-injectivity is needed** if supplied a short two-digit rule \(d\bmod p^2\in\Psi(a)\), \(|\Psi(a)|\le J\). Each d-residue class has at most \(n^{o(1)}\) actual distinct d-values by (1), and each such value has \(n^{o(1)}\) true chord realizations by the cubic divisor bound. Thus the rule captures at most \(Jp\,n^{o(1)}\) actual ordered pairs, including when \(a=0\). The menu here is indexed only by the **first raw gap digit**, not the exact normalized gap or one of its full endpoint roots.

## 3. Keeping the true eight-root weights

For any fixed actual anchored chord \((x,y)\), its six remaining roots have total multiplicity at most \(T_6(X)\) by the usual additive shift Fourier bound on \(|F|^6\). Thus the two-digit receiver above, on the original marked eight-root ledger, pays at most
\[
                         J p\,n^{o(1)} T_6(X)
                     \le J p\, n^{1+o(1)}\sqrt{T_8(X)}.
\]
The same reasoning on the first-digit receiver pays \(O(JpB T_6(X))\). If one extra true head \(v\) is observed before choosing the two-digit rule, count its \(n\) possibilities and use \(\int |F|^5\le T_4^{3/4}T_8^{1/4}\) for the last five roots. This costs at most \(Jp\,n^{5/2+o(1)}T_8^{1/4}\).

For clarity about the native comparator, if \(r_{z,b}\) counts true four-root sums with exact integer score \(z\) and first root raw residue \(b\bmod p\), then \(\sum_{z,b}r_{z,b}^2\ge T_8(X)/p\). This count **includes** identical marked first roots. Subtracting at most \(nT_6(X)\), the nonidentical marked supply is still \(\gg T_8(X)/p\) when \(T_8\ge n^{5+\delta}\) and \(\beta<(1+\delta)/2\) with fixed slack. At near-sixth low folds, \(\beta>2/3\) may be chosen comfortably inside that range. The two-digit upper bounds are power-small relative to this supplied mass (including the one-extra-head version at near-sixth). The note does **not** supply the digit menu, assert a graph relation between the two normalized readings, or establish the unrestricted eighth moment.

**Branch regression.** [GitHub Actions 49005920370 / job 150733351487](https://github.com/Su-long-ai/math/actions/runs/49005920370/job/150733351487) passed the actual derivative digit identity, exact score-fibre shifts into the true lattice kernel, and same-level eight-root multiplicity counts, for four primes and both pure and nonpure cubics, with and without raw (p^2) aliasing. In the nonpure (p=17) fixture with aliases there were 72 genuine marked chords, a best two-digit graph captured six, and the actual marked ledger contained 3,233,798 offdiagonal ordered octets. This is finite checking of the counting conventions, not a proof of an arbitrary menu supplier.
