# Uniform full-angle cancellation at a genuine long unit label

2026-12-15 UTC. **Proved full-circle absolute-amplitude bound;
not relative fourth-energy contraction.**

Let \(L=\log X\), \(y=L^{3/2}\), and \(X^a\le U\le X\)
for fixed \(a>0\), with the original smoothness cutoff frozen.
Let \(Q\) be one of the genuine squarefree long labels from
the [amplified inverse](polylog-friable-energy-amplified-top-prime-inverse.md).
It consists of bank primes at least \(L^{b_0}\), \(b_0>1\).
Write \(s=\lfloor\log Q/\log y\rfloor\), and assume
\(L^{1/2+c_0}\le s\le L^{1-c_0}\) for fixed \(c_0>0\).
This covers the actual critical amplification, which may choose
an order just smaller than \(L^{5/8}\).
For \(N_Q=\#\{n\le U:P^+(n)\le y,\ (n,Q)=1\}\), define
\[
 F_{\chi,Q,U}(\theta)=\sum_{n\le U,\ P^+(n)\le y,\ (n,Q)=1}
                  \chi(n)e(n\theta).
\]
For a \(1-o(1)\) fraction of characters modulo **each such \(Q\)**,
including a \(1-o(1)\) fraction of primitive characters,
\[
                 \sup_{\theta\in\mathbb R}|F_{\chi,Q,U}(\theta)|
                      \ll_a N_Q\,Q^{-\gamma}                 \tag{1}
\]
with a fixed \(\gamma>0\) (one can choose it uniformly in
these ranges). No equality is asserted between the genuine
twisted and untwisted integrands. Their weighted paired
integrals for two native labels still agree exactly as in the
amplified inverse.

## 1. Short products: uniform additive phase and cutoff

Let \(B\) contain all primes in \((y/2,y]\) not dividing \(Q\),
with \(M=|B|=L^{3/2+o(1)}\). Choose an integer
\(r=\lfloor\lambda s\rfloor\) with \(\lambda>0\) sufficiently small.
For each \(j\le r\), consider the actual \(j\)-element subsets \(D\)
of \(B\), writing \(p_D=\prod_{p\in D}p\), and their sum
\[
 G_j(\theta,W)=\sum_{|D|=j,\ p_D\le W}\chi(p_D)e(\theta p_D).
\]
For a fixed tiny \(\xi>0\), take
\(k=\lfloor(1-\xi)s/j\rfloor\). Then \(jk\gg s\),
\(jk\le s\), and \(y^{jk}<Q\). The complete character moment
therefore sees literal equality of the two integer products,
not modular collisions. The multiplicity of one product of
\(k\) words is at most \((jk)!/(j!)^k\), even if a prime recurs
across words: label its occurrences and allocate them to the
ordered blocks. There are at most \((M^j/j!)^k\) words on one side.
Consequently
\[
 \mathbb E_\chi |G_j(\theta,W)|^{2k}
                        \le (jk)! M^{jk}/(j!)^{2k}.
\]
This argument works with the real additive phases and
any actual product cutoff; no complete additive sum is used.

Put \(A=L^\epsilon\sqrt{sM}\) with a small fixed \(\epsilon>0\).
At threshold \(A^j/j!\) the exceptional fraction has upper bound
\[
                   L^{-2\epsilon jk}\le\exp(-c\epsilon s\log L).
\]
One can union over every realized cutoff (at most \(M^r+1\))
and one angular mesh of spacing \(\ll(y^r M^r+1)^{-1}\),
using a sufficiently fine absolute constant.
The derivative is \(O(y^r M^r)\) for all \(j\le r\); interpolation
can be absorbed by a factor 2 in \(A\).
There are \(\exp(O(r\log L))\) such tests.
Taking \(\lambda\ll\epsilon\), the result is a common set of
characters with exceptional fraction
\(\exp(-c'\epsilon s\log L)\) such that, uniformly,
\[
            |G_j(\theta,W)|\le (2A)^j/j! \quad (0\le j\le r).
                                                               \tag{2}
\]
These are full real angles. One may impose a further
\(\exp(O(r\log L))\) family of predetermined coefficient rules
of magnitude at most one by the same argument with \(\lambda\)
smaller. For the actual exclusion below we need only (2).
The nonprimitive fraction is at most
\(\sum_{p\mid Q}1/(p-1)=o(1)\).

## 2. Actual deletion of singleton top factors

Use the saddle \(\alpha\) for the alphabet of primes up to \(y\)
not dividing \(Q\) at height \(U\).
The removed primes do not change \(\alpha=1/3+o(1)\):
the full saddle sum at \(1/3-\eta\) is already much larger
than \(\log U\) on its upper dyadic bank, which loses at most
\(O(s)\ll M\) primes, and at \(1/3+\eta\) the full sum is
\(o(\log U)\), for each fixed small \(\eta>0\).
As in the [elementary arbitrary-palette saddle estimate](polylog-friable-energy-palette-extremality.md#uniform-saddle-ratio-for-deleting-any-bank),
the independent-geometric Berry--Esseen bound and Rankin give
\[
 N_Q\gg L^{-C}U^\alpha Z_Q(\alpha),\qquad
 N_Q(U/Z)\le (U/Z)^\alpha Z_Q(\alpha)
                \ll L^C Z^{-\alpha}N_Q,
\]
where \(Z_Q(t)=\prod_{p\le y,\ p\nmid Q}(1-p^{-t})^{-1}\).
This quotient estimate needs no asymptotic for a short interval.
Set \(K=\sum_{p\in B}p^{-\alpha}(1-p^{-\alpha})=L^{1+o(1)}\);
in particular \(K\asymp M(y/2)^{-\alpha}\).
For \(k_B(n)=|\{p\in B:p\parallel n\}|\), the stock
\(k_B(n)<K/2\) is \(O(N_Q L^C e^{-c K})\). Indeed multiplication
by \(2^{-k_B(n)}\) changes each Euler factor at \(p\in B\)
by the exact ratio \(1-\tfrac12 p^{-\alpha}(1-p^{-\alpha})\);
use Rankin at \(\alpha\) and multiply by \(2^{K/2}\).

Every genuine remaining \(n\) can be written \(p_D v\) with
\(|D|=r\), \(p_D\) squarefree, \((p_D,v)=1\). The **exact**
linear reconstruction uses coefficient
\[
                \binom{k_B(v)+r}{r}^{-1}
\]
for each representation, keeping \(k_B(v)+r\ge K/2\).
The number of such representations is the binomial for the
actual \(n\); the reciprocal now depends only on the actual
cofactor \(v\). In particular it is not an absolute Fourier
majorization of a failed pointwise divisor inequality.

For each genuine \(v\), let \(I(v)=B\cap\{p:p\mid v\}\).
To exclude \(I(v)\) in the mark sum, apply exact
inclusion--exclusion, fixing any \(i\) selected primes
\(J\subseteq I(v)\). The remaining prime product has \(r-i\)
factors; it is evaluated at real angle \(\theta v p_J\) and a
changed real cutoff \(U/(v p_J)\). If it must avoid \(J\) itself
to avoid repeated marks, impose this in the original moment
test: (2) holds simultaneously for every pre-forced
\(J\subseteq B,\ |J|\le r\), since this only multiplies the
size of the union by \(\exp(O(r\log L))\).
Write \(K_{\max}=O(L/\log L)\) for the number of distinct bank
primes in any true cofactor through \(U\).
Then for each \(v\) the bound from the two exact steps is
\[
 \sum_{i=0}^r\binom{K_{\max}}i\frac{(2A)^{r-i}}{(r-i)!}
          \le\frac{(2A)^r}{r!}\exp(K_{\max}r/(2A)).
\]
Since \(s\ge L^{1/2+c_0}\), the exponential factor is
\(\exp(o(r))\). Each \(v\) is a true unit smooth root
\(\le U/(y/2)^r\) and the reconstruction factor is
at most \(r!/(cK)^r\). Thus the contribution of all high-mark
roots in absolute value is at most
\[
 N_Q L^C
       \left[\frac{C A(y/2)^{-\alpha}}K\,e^{o(1)}\right]^r
              \le N_Q L^C\big[C L^\epsilon\sqrt{s/M}\big]^r.
\]
Here the last constant is uniform by the dyadic comparability
of the prime weights, not an informal subpower replacement
at a subpower modulus. Since \(s\le L^{1-c_0}\),
\(M=L^{3/2+o(1)}\), and \(r\asymp\lambda s\), this and the
paid low-mark part give (1). Actual cutoffs \(U\) do not
require changing the choice of good characters in (2).

## 3. The genuinely different remaining estimate

For one \(Q\), good-character (1) and Parseval give the
absolute fourth bound \(N_Q^3 Q^{-2\gamma}\).
This is at the \(U^{1-o(1)}\) scale, larger than the
critical original energy \(U^{3/4+o(1)}\).
The mixed native-label integral remains invariant for
every \(\chi\); cancellation of (1) is not enough to bound
it relative to the same unknown energy. In particular
one cannot use (1) as a universal relative estimate
for arbitrary retained substocks. A true substock chosen
in one unit residue modulo \(Q\) has \(\chi(n)\) constant
there, and can have \(U^{1/3-o(1)}\) members by pigeonhole
because \(Q=U^{o(1)}\). Its twisted energy is precisely its
untwisted energy, consistently with (1).
A nonsmooth functional comparison shows the (L^2) budget
itself can be sharp. For a prime (Q), take all (Q-1) unit
residues in each of (J) consecutive full (Q)-blocks.
A primitive twist is one Dirichlet kernel of height (J) times
an incomplete Gauss polynomial of height (O(\sqrt Qlog Q));
its native multiples-of-(Q) gap energy is of order (J^3 Q^2),
which is (N^3/Q), exactly the scale of the squared amplitude
bound times (N), up to logarithms. That example is not smooth.
Neither model says the full smooth cofactor stock concentrates
its energy in such residue patterns. The missing positive step
is an energy-weighted spread statement for the actual
native two-shore words or an estimate that bypasses it.

The finite replay checks the integer product moment
support and the exact restricted-cofactor reconstruction
with a nontrivial quadratic character and genuine additive
phases. It does not assert the asymptotic bound from numerical
data.
