# Uniform fine combs for the whole marked ledger, and separated true high pairs

**Proved on genuine dyadic shells, all amplitudes.** A prime-grid
observation with a sufficiently fine real aperture recovers the
entire old marked sum up to a power-small **absolute** error on
an excess scale. It is uniform over bounded signs, over the real
centre, and even after deleting a controlled list of numerators.
This does not by itself bound the centre. In a different, positive
consequence we obtain many actual paired high points at the same
real displacement, not merely a high smoothed average.

## 1. Fixed stock and a uniform replacement of the central equality

Use the [physical block notation and estimates](../notes/support-astra63-absolute-frequency-blocks-and-broad-rational-cells.md).
The ordinary roots \(A\), \(|A|=n\), lie in a comparable shell
\(x\asymp M\), \(M\le n^{C}\) and \(f\) is a fixed integral cubic;
negative shells can be reflected. Write \(L=n^{o(1)}\), changing
from line to line. For the two actual quartets \(X,Y\in A^4\) put
\[
    u=f(X_1)+f(X_2)-f(Y_1)-f(Y_2),\qquad
    v=f(X_3)+f(X_4)-f(Y_3)-f(Y_4),\qquad k=u+v .
\]
Thus \(C_4(u)\) is the number of ways to obtain the first reading
and similarly for the second. Mark by \(p\mid u\) at one old prime
\(p\asymp P,\ P\le n^2\), or use \(P=p=1\) without a mark.
For **any** complex weights \(|W(X,Y)|\le1\), define
\[
 \mathcal W_{p}=\sum_{p\mid u,\ k=0}W(X,Y),\qquad
 \Phi_{p,W}(\theta)=\sum_{p\mid u}W(X,Y)e(k\theta).
\]
A real displacement or any nonlinear probe at the marked pairs can
be included in \(W\). It may be chosen after both primes and all
translations are known, but is the **same function of the octet**
across a given angular comb. If initially specified only on the
central cohort, use any extension bounded by one.

Take \(Q,R\ge1\) of polynomial size, and \(\nu_R\) a nonnegative
mass-one trigonometric kernel supported **in Fourier space** on
\(|k|\le C_0R\), \(C_0\) fixed. For almost all primes \(p\asymp P\),
then almost all primes \(q\asymp Q\), simultaneously for every
\(\beta\in\mathbb T\), \(W\), and every excluded menu
\(J\subseteq\mathbb Z/q\mathbb Z\), we have
\[
 \boxed{\displaystyle
 \left|\frac1q\sum_{a\notin J}
     (\nu_R*\Phi_{p,W})(\beta+a/q)-\mathcal W_p\right|
 \le \frac{L n^7}{P Q}\left(1+\frac R{M^2}\right)(1+|J|).}             \tag{1}
\]
One may insist at the same time on the unmarked result and any
fixed list of permutations of slots. Prime parameters here and below
tend to infinity unless the mark is omitted. The averaging argument
also works with all integers in the second bank.

**Proof.** The absolute number of marked tuples with
\(|k|\le C_0R\) is at most
\[
             \left(\sum_{p\mid u} C_4(u)\right)
                       O\!\left(n^3(1+R/M^2)\right).
\]
For the second factor fix three actual roots and use the derivative
bound for the fourth. The first factor is \(\le L n^4/P\) at a
typical \(p\), since the zero term costs \(T_4\ll L n^2\) and each
nonzero \(u\) has at most \(L\) prime factors. This includes the
unmarked case. The whole comb picks out exactly \(q\mid k\) with
phase \(e(k\beta)\). Its zero term has weight one. Among the counted
tuples with \(k\ne0\), divisor averaging over \(q\) loses at most
\(L/Q\) on average. Markov with a slowly growing factor gives the
same bound up to \(L\) on a typical bank. This proves (1) with
\(J=\varnothing\), even in total variation on the individual
octets: the majorant has not used \(W\). Each deleted term costs at
most the entire displayed tuple count divided by \(q\), using
\(|\widehat\nu_R|\le1\). This proves (1) without any pigeonholing in
the weights or translations.

In particular at \(M=n^{2+o(1)}\), take
\[
    0<\delta\le 1,\quad 0\le\sigma,\quad \kappa>0,\quad
    \sigma+\kappa<\delta,\qquad
    Q=M n^\sigma,\qquad R=Q^2 n^\kappa .
\]
A central signal of absolute size \(\ge n^{5+\delta}/P\)
survives with relative error \(o(1)\), even upon deleting
\(n^{\delta-\sigma-\kappa-\epsilon}\) arbitrary numerators for
fixed \(0<\epsilon<\delta-\sigma-\kappa\). For instance with
\(W=e(du)\), the true marked signal is
\[
 \sum_{p\mid u} C_4(u)^2 e(du)=\frac1p\sum_{i\bmod p}H(d+i/p)
                        \ \ge H(d)/p,
 \quad H(d)=\int |F(\theta)F(\theta+d)|^4\,d\theta .
\]
Here \(\Phi_{p,W}=G(\theta)\,p^{-1}\sum_i G(\theta+d+i/p)\)
where \(G=|F|^4\). The mark at the old prime is intact;
the new rational grid is **not** a new modulus replacing \(p\).
The estimates do not assert that a nonprincipal old lift has the
same size as the total or that a particular nonzero probe is large.

## 2. A fan on each fine grid with the same unshifted real displacement

Suppose \(H(d)\ge n^{5+\delta}\). With the same parameters, for
**every** real \(\beta\) and every typical \(q\) above, there are at
least \(n^{\delta-\sigma-\kappa-o(1)}\) different nonzero \(a\bmod q\)
with an actual \(\theta\) satisfying, for a fixed
\(0<\zeta<\kappa\),
\[
 \left\|\theta-\beta-a/q\right\|\le n^\zeta/R,\qquad
 \min(|F(\theta)|,|F(\theta+d)|)\ge c(H(d)/T_4)^{1/4}.                 \tag{2}
\]
Here \(c>0\) is an absolute small constant. One may take the same
typical \(q\)'s for all the displacements meeting this threshold.
For any one \(\beta,d\), the resulting points over the distinct
typical primes are separated by \(\gg Q^{-2}\), giving in total
at least \(n^{2+\delta-\kappa-o(1)}\) points. The proof below uses
the **unmarked** instance for these actual endpoints; no displacement
has been replaced by \(d+i/p\).

Indeed apply (1) unmarked with \(W=e(du)\) to
\(\Gamma_d(\theta)=G(\theta)G(\theta+d)\). For \(G\) alone the
analogous argument uses only \(C_4\) and gives
\[
  \left|\frac1q\sum_a(\nu_R*G)(\beta+a/q)-T_4\right|
      \le \frac{L n^3}{Q}\left(1+\frac R{M^2}\right)
      \le n^{1+\sigma+\kappa+o(1)}=o(T_4),
\]
since \(T_4\ge n^2\). This holds also at the translated centre
\(\beta+d\). Where either endpoint is below the amplitude in (2),
the product is at most \(c^4(H(d)/T_4)(G(\theta)+G(\theta+d))\).
Its contribution under this positive comb is less than \(H(d)/4\)
for small enough \(c\).

Choose \(\nu_R\) to be a normalized fixed \(j\)-th power of the
Fejér kernel of degree \(\lfloor R\rfloor\). Its Fourier width is
\(O_j(R)\) and its mass outside \(\|t\|\le n^\zeta/R\) is
\(O_j(n^{-\zeta(2j-1)})\), by the bound
\(O(\min(R,1/(R\|t\|^2)))\) and the lower bound \(\gg R\)
on a central interval of width \(\gg R^{-1}\) before powering.
Choose fixed \(j\) large enough that multiplying this tail by
\(n^8\) costs \(o(H(d))\). Thus a positive fraction of \(H(d)\)
is carried at the indicated actual high endpoints inside the stated
apertures. The zero numerator alone costs at most
\(n^{5+\sigma+\kappa+o(1)}=o(H(d))\), as does each other tooth
separately by the proof of (1). Dividing proves the count. Reduced
fractions at distinct prime denominators in the bank differ on the
circle by at least \(1/(4Q^2)\), and the aperture is \(o(Q^{-2})\).
This proves the separation claim. At every such point the marked
positive wave above is also at least \(\Gamma_d(\theta)/p\), just
by its principal summand.

## 3. Exact, rather than approximate, high teeth at larger denominators

For this variant there is **no critical-shell condition**. Allow any
polynomial-height integer input with the same fourth-moment bound.
Drop the smoothing. The total number of octets with \(p\mid u\)
is at most \(L n^8/P\) at a typical old prime, from the first factor
in §1. Thus the same proof gives (1) for the raw unsmoothed values
with right hand side
\[
                    \frac{L n^8}{P Q}(1+|J|).
\]
For \(G\) alone the corresponding error with no exclusions is
\(L n^4/Q\). At \(Q=n^{3-\delta+\eta}\), \(0<\eta<\delta\),
each typical prime \(q\asymp Q\), every \(\beta\), and every
\(d\) with \(H(d)\ge n^{5+\delta}\) therefore have at least
\(n^{\eta-o(1)}\) **exact** nonzero teeth \(\theta=\beta+a/q\)
meeting the two amplitude inequalities of (2). Indeed the error
for \(G\) is \(o(T_4)\), and deleting any one term in the unmarked
\(\Gamma_d\) mean costs at most \(n^8/q\). Repeat the low-endpoint
estimate of §2, now without a tail.

With \(\beta,d\) fixed, the exact teeth also have at least
\(n^{6-2\delta+4\eta-o(1)}\) **distinct exact differences** on
the circle. Differences from different prime denominators \(q<q'\)
have reduced denominator \(qq'\) and the numerator modulo each
prime recovers the corresponding chosen tooth. Multiply the pair
count for the typical primes by the square of the minimum tooth
count. This gives exact distinctness only: spacing of these
differences at the physical scale \(M^{-3}\) need not follow.

## 4. Tests and limits

[Exact controls](../experiments/original_physical_combs.py) compare
the central and off-centre weights on actual marked octets, with a
real signed phase, a translated grid and missing numerators, and
check a true fifth-scale interval. These controls test identities
rather than the asymptotic parameters.

The numerator choices can depend on the denominator, centre and
displacement. The separated **approximate** inventory need not have many
different differences, and (2) does not assert membership in a
prescribed amplitude dyad. A centre carrying arbitrary complex signs
is reproduced in (1), not bounded by a smaller sum of absolute values
at the selected teeth. In particular no contradiction at the central
winner follows. A next test is to use relations between choices of
numerators across several prime grids at the **same** displacement,
rather than to argue by their number alone.
