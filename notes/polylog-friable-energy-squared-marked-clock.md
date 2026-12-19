# A squared singleton ledger and a marked clock comparison

19 December 2026 UTC. **A same-inventory fluctuation and transport
bound, not the missing upper bound for the positive singleton drift.**
The setting and the strict regularizer are those of the
[band feedback](polylog-friable-energy-strict-singleton-band-feedback.md).
Freeze \(V,L=\log V,y\ll L^{3/2}\), use squarefree old stocks,
and take \(\lambda=.748\). The whole allowed prime palette is
coprime to an external fixed \(q\) (take \(q=1\) if unmarked).
Write \({\cal Q}_{{\cal B},q}\) for the finite Mellin norm of the
strict count on the true \(q\mid h,\ h\ne0\), and
\(X_q={\cal Q}_{{\cal B},q}+D_*\) with the same deterministic
\(D_*\) as in the feedback. In particular the true integrated
\(N(H)^2\) is \(O_A(L^{-A}D_*)\) for every fixed \(A\).
Set \(Z=L^{(5-3\lambda)/4}/\log L=L^{.689}/\log L\).

## 1. Square before summing actual missing primes

Fix the actual palette, missing \(J'\subset[P,2P]\), \(m=|J'|\),
and \(A_0=A_{\cal B}(H/P)\). For each \(p\in J'\), a singleton
count \(S_{p,q}(H)\) in one slot has \(pa\) at true height
\(H/p\); enlarge positively to \(p A_0\).
Use the sum profiles at the literal \((s,c)\), where \(c\bmod q\)
is the residue of the first root in each representation.
The base profile \(T(s,c)\) has
\(\sum_{s,c}(T(s,c)-2)_+^2\le Q_q(H)\), since at most the identical
and reversed pairs are trivial in each cell. The mixed profile
\(C_p(s,c)\) gives the bound
\[
 S_{p,q}(H)\le 2NN_0+\sqrt{Q_q(H)\sum_{s,c}C_p(s,c)^2},
 \qquad
 \sum_{s,c}C_p(s,c)^2=NN_0+
             \sum_{j\ne0:q\mid j} r_A(pj)r_{A_0}(j).
\]
In the exact transpose the residue condition is \(q\mid pj\),
equivalent to \(q\mid j\) because \(p\) is a unit. The displayed
zero term is separate. At nonzero arguments the product is
bounded by \(r_A(pj)+r_{A_0}(j)+e_A(pj)e_{A_0}(j)\),
where \(e=(r-1)_+\). For the last term, one Cauchy over the true
\((p,j)\) has squared legs
\[
 \sum_{h\ne0:q\mid h}d_{J'}(h)e_A(h)^2,\qquad
 m\sum_{j\ne0:q\mid j}e_{A_0}(j)^2 .
\]
The first identity counts literal divisors of nonzero \(h\).
In the original finite \(H\)-measure, Cauchy bounds
\((\int S_{p,q})^2\) by \(8(\int NN_0)^2+
2{\cal Q}_{{\cal B},q}\int\sum C_p^2\).
Sum in \(p\) and apply Mellin Cauchy to the last two legs:
only the short one changes height \(H/P\), with cost
\(P^{-\lambda}\) before the square root. The true shortened
ceiling is \(V/P\), and the stock is empty below height \(1\).
Thus, retaining a tall weighted moment \({\cal T}_{\rm tall,q}\)
defined by integrating the first squared leg at actual \(H\),
\[
 \sum_{p\in J'}\left(\frac{\int S_{p,q}}{X_q}\right)^2
 \ll_A mL^{-A}
     +\sqrt m\,P^{-\lambda/2}
         \left({\cal T}_{\rm tall,q}/X_q\right)^{1/2}.           \tag{1}
\]
The zero and occupied-first-representation pieces use only
\(NN_0,N^2,N_0^2\) and the regularizer.

Let \(\delta_{p,q}=\log X_q({\cal B}+p)-\log X_q({\cal B})\ge0\).
The repeated-valuation pieces contribute \(O(p^{-\lambda/2})\)
per logarithmic jump, and the total jump is \(O(p^{-\lambda/4})\).
The usual proofs with true height \(H/p\) also work at fixed
\(q\): the norm is the \(L^4\) norm of
\((P_q|F|^2)^{1/2}\) in height and angle, with the triangle
inequality by orbit Cauchy, and dilation by a \(q\)-unit
preserves the angle norm. Here \(P_q\) averages the \(q\) shifts.
The two diagonals cost at most \(2\int N^2\).
Using \({\cal T}_{\rm tall,q}\le (L/\log P)X_q\), (1) gives
\[
 \sum_{p\in J'}\delta_{p,q}^2
 \ll mL^{-A}+\sum_{p\in J'}p^{-\lambda}
       +\sqrt m\,P^{-\lambda/2}(L/\log P)^{1/2}.               \tag{2}
\]
Summing all dyads yields \(O(Z)\) at **each actual palette**.
In the real Bernoulli clock the predictable rate still divides
by \(1-t\); only after \({\bf E}\sqrt m\le
\sqrt{(1-t)N_P}\) does its expected integral give \(O(Z)\).
This bounds quadratic variation, not the positive first drift.

## 2. Comparing marked and unmarked random ratios

Reveal the allowed primes independently with probability \(t\).
For \(Y_q=\log X_q\), the two-point entropy of \(e^{uY_q}\)
conditional on all other prime flags is at most
\[
 C u^2 t(1-t)\delta_{p,q}^2 e^{uY_q({\cal B}\setminus\{p\})},
 \qquad |u|\le2 .
\]
Indeed entropy is bounded by the covariance with the logarithm;
the two-point difference is estimated using the bounded jump.
By tensorization, \((1-t)e^{uY_q({\cal B}\setminus\{p\})}\)
rewrites as the expectation at the absent flag. Thus (2) applies
inside the tilt by \(e^{uY_q}\), on one actual palette.
Under that tilt the conditional absence probability is
\((1-t)/(1-t+t e^{u\delta_{p,q}})\le C(1-t)\).
Jensen controls its expected \(\sqrt m\) by
\(C\sqrt{(1-t)N_P}\), and the linear terms similarly.
The entropy bound and Herbst integration give
\[
 \log{\bf E}e^{u(Y_q-{\bf E}Y_q)}
   \ll u^2\,\Xi,\qquad \Xi=t\sqrt{1-t}\,Z,\quad |u|\le2.         \tag{3}
\]
For an independent random suffix over a fixed actual base
palette with per-prime inclusion probabilities at most
\(\epsilon\), the same proof using the uniform (2) gives
\(\Xi=\epsilon Z\). Both statements hold after conditioning
specified allowed primes to be absent and removing them from
the reveal universe.

Apply (3) to \(q\) and \(1\) in the **same** remaining random
palette. Jensen and Cauchy for the two centered logs give
\[
 e^{-C\Xi}\frac{{\bf E}X_q}{{\bf E}X_1}
 \ \le\ {\bf E}(X_q/X_1)\
 \le\ e^{C\Xi}\frac{{\bf E}X_q}{{\bf E}X_1}.                    \tag{4}
\]
In particular this does not assert that a random denominator
can be replaced by its own expectation inside an arbitrary
receiver.

For a concrete positive use, fix a possible receiving band \(J\)
and sum the actual missing \(j\)-subsets \(I\subset J\setminus{\cal B}\)
with \(q_I=\prod_{p\in I}p\). Apply (4) after conditioning \(I\)
absent. Denote \(\overline X_1={\bf E}X_1\) in the original
clock; the conditional mean is between
\(e^{-CjP^{-\lambda/4}}\overline X_1\) and \(\overline X_1\)
by the deterministic one-prime jump bound.
For a genuine full-palette strict word \(w\) set \(d_*(w)\)
to the number of \(p\in J\) dividing its true gap but dividing
none of its four roots. Let \(v(w)=\omega(\prod_i w_i)\) and
let \(a(w)\) be its true finite height integral weight. Then
\[
 {\bf E}\frac{\sum_{I\subset J\setminus{\cal B},\,|I|=j}
                  {\cal Q}_{{\cal B},q_I}}{X_1}
 \le \frac{(1-t)^j e^{C(\Xi+jP^{-\lambda/4})}}{\overline X_1}
 \left[\sum_w a(w)t^{v(w)}\binom{d_*(w)}j
                     +\binom{|J|}j D_*\right].                \tag{5}
\]
The bracket is exact before adding the regularizer: a word
survives a fixed missing subset precisely if all its own primes
remain eligible, and its membership probability is \(t^{v(w)}\).
The true missing label term is not evaluated on independent
roots. The repeated regularizer in (5) is charged for every
candidate subset; it is not recovered by a divisor bound at zero.

A finite replay checked 168 mixed profiles (212,776 transposed
counts) and matched the conditional factorial expression with the
169,592 genuine strict words in a small stock. This is an
arithmetic check, not an input to any estimate.

These comparisons do not bound the positive arithmetic moment
in (5), or the central high-missing strict drift. In particular a saving with logarithm \(o(Z)\) cannot in
general absorb this full-clock transport cost. No completion of S01 follows.
