# Same-prime signed upper for actual gap products and ratios

**Unrestricted scalar cubic eighth moment remains OPEN.** These are
finite-field cancellation bounds on the original true score relation,
not synthetic circular labels. They do not prove that the native
supplier has a winning projection in these signed markers. In
particular the old mixed pair \((H',I)\) is not replaced by a new
multiplicative character of a gap product.

Work with a fixed integer cubic \(f\), true roots \(A\subset[-M,M]\),
\(n=|A|\), and \(L=M^{o(1)}\). Select ordinary primes \(p\asymp P>n\)
not dividing the fixed bad coefficients. At typical \(p\), both
\(M_{2,p}=\sum_{a\bmod p}\#\{x:x\equiv a\}^2\) and
\(N_{2,p}=\sum_{b\bmod p}\#\{x:f(x)\equiv b\}^2\)
are at most \(Ln\). This follows by counting the actual nonzero raw
or score pairs and their true prime divisors; exact score equality
has at most \(3n\) occurrences. At a typical \(p\) we also have
\[
\sum_{t\ne0,\ p\mid t}r_4(t)^2\ll L T_8/P.
\tag{1}
\]
Indeed in sum over the bank each nonzero integer \(t\) has at most
\(L\) prime divisors, and prime count loses only \(L\). One can make
these typical exceptions negligible by increasing \(L\).
The usual uncut \(T_4\ll Ln^2\) follows from the exact binary cubic
score receiver.

## 1. The two true directed raw gaps

A true quartet is written as two chords
\(U=f(x)-f(y)\), \(V=f(z)-f(w)\), gaps \(j=x-y,\ k=z-w\),
and \(t=U-V\). All roots are original. For fixed \(a\ne0\bmod p\),
one signed marker is \(e_p(a j k)\). On units one may instead use
\(e_p(a j/k)\), with zero-gap residues omitted.
More generally use \(e_p(a\phi(j)\psi(k))\), for separate bounded-fibre
maps on their declared domains. Choose arbitrary weights \(u_{xy}\),
\(v_{zw}\) on the two actual chords, independent of the opposite chord,
with \(|u_{xy}|\le \tau_U,\ |v_{zw}|\le \tau_V\). These can include
actual chord-only masks. Write
\[
S_{p,a}(\theta)=\sum_{p\mid U-V}u_{xy}v_{zw}\,
                 e_p(a j k)\,e(\theta (U-V)),
\]
with the analogous ratio version. Independent real shifts on either
chord can always be absorbed into their weights. Then
\[
\sup_\theta |S_{p,a}(\theta)|
                \ll L\tau_U\tau_V n^2\sqrt p.
\tag{2}
\]
Expand the exact native congruence by \(\ell\bmod p\) and group each
shifted chord polynomial by its actual gap residue. The finite
bilinear matrix \(e_p(a j k)\) has Euclidean norm \(\sqrt p\);
inversion of \(k\) just permutes distinct unit indices. Cauchy
over \(\ell\) bounds the result using the average squared gap-vector
norm on each shore. By additive orthogonality this norm is bounded
by \(\tau_U^2\sum_{j,d} N_{j,d}^2\) for the first shore, where \(N_{j,d}\)
counts genuine chords with raw gap \(j\) and score difference \(d\)
modulo \(p\). For \(j\ne0\) the map \(x\mapsto f(x)-f(x-j)\)
is genuinely quadratic over \(\mathbb F_p\), so it gives at most
two possible residue pairs at each \((j,d)\). Weighted by the actual
raw multiplicities \(m_x\), the squared sum of these cells is at
most \(2\sum_{x,y} m_x^2m_y^2=2M_{2,p}^2\). For \(j=0\) only
\(d=0\) occurs and adds \(M_{2,p}^2\). Thus (2) uses the actual
unpruned raw residues, not a permutation assumption. Bounded-fibre
reindexing increases the two vector norms only by the square root
of the product of those fibre bounds.

## 2. Appending the exact other four roots

The actual octet condition is \(U-V=R-S=t\), equivalent to
\(C=U-R=V-S\). Here \(R,S\) are two other real chords. Prescribe
independent arbitrary chord-only weights bounded by
\(\tau_R,\tau_S\) there. The exact \(t\)-coefficient coupling yields
an eight-root signed sum bounded by
\[
L\,\tau_U\tau_V\tau_R\tau_S\,n^4\sqrt p.
\tag{3}
\]
Indeed integrate (2) against the remaining two true chord
polynomials. Each latter polynomial has \(L^2\) norm at most
\(L\tau_R n\) or \(L\tau_S n\) by the exact oracle-free
binary score multiplicities, and their product has \(L^1\)
norm \(L\tau_R\tau_S n^2\). This is an exact pairing on the
integer \(t\), not equality only modulo \(p\).

A native first-digit phase \(e_p(b\,t/p)\) shifts the \(\theta\)
in (2) by \(b/p^2\). An arbitrary fifth lag factor \(w_t\)
with a Fourier--Stieltjes representation of total variation at
most one can also be included in (3). In particular the **full**
original \(c_t=\mu^{-1}\int_\Omega e(t\alpha)\,d\alpha\) does this.
The other four original factors \(c_U,c_V,c_R,c_S\) and their own
dyad masks can be put into the four individually bounded chord
weights. A freely masked fifth dyad with \(|w_t|\le s\) need
not have measure norm \(O(s)\), so (3) does not automatically
scale by \(s\). That stronger fifth-mask comparison is not
claimed for the two-gap marker.

A single exact \(C\) guard may be inserted by another circle Fourier
average; a mod-\(p\) residue indicator for \(C\), or its complement
\(C\not\equiv0\), costs Fourier \(L^1\) norm at most two. All these
arguments only change independent phases of true chords. They do
not allow arbitrary masks involving all eight roots at once.
Zero \(t\) can be deleted at \(\ll Ln^4\), since it is at most
\(T_4^2\). Any specified physical repeat is also \(O(Ln^4)\) at
typical \(p\), before multiplying the bounded weights:
a repeat on one quartet forces a three-slot residue equation.
After a canceling repeat this has at most \(nN_{2,p}\) instances;
for a same-sign repeat it has shape \(2f(x)-f(y)-f(z)=0\bmod p\)
and Cauchy gives at most \(nN_{2,p}\) again. The other quartet has
at most \(T_4\) instances once \(t\) is read. For a cross-quartet
repeat, the projected count of the first quartet is at most
\(n^2 N_{2,p}\), by finite residue convolution. One fixed raw
root of the other leaves an exact three-slot equation of at most
\(Ln\) instances: fix a third residue score in that binary
subproblem, use the true binary divisor bound away from zero,
and handle the bounded set producing zero by the exact zero
binary multiplicity. These independent stock bounds justify
the omissions without asserting arbitrary privacy-like masks.

At a selectable \(P=n^{1+\beta}\) the numerical signed scale in
(3), divided by \(\tau_U\tau_V\tau_R\tau_S\), is smaller than the
unweighted native \(T_8/P\) when \(T_8\ge n^{5+\delta}\) and
\(\delta>1/2+3\beta/2\). A fifth dyad of subpower amplitude permits
the analogous scale comparison. This is an **upper**; there is
no lower calibrated genuinely oscillating \(jk\) or \(j/k\)
mode asserted here.


### Whole-quartet source and target gauges on the same old bins

In fact (3) permits arbitrary *source-only* and *target-only* weights
on the two genuine four-root rows \(E=(U,R)\), \(F=(V,S)\), bounded
in magnitude by their stated chord-amplitude products. The forecasts
may depend on the full relevant row, including its own four roots,
but not on the opposing row. This does not follow from factoring
each of the four chord weights; instead work in the true
\((C,u)\) bins with \(u=U\bmod p=V\bmod p\).
Keep \(R\ne0\) as an exact score (and \(S\ne0\) on the other
shore); the usual physical masks may then be included in the
unary weights. Omitting the zero-score chord costs \(O(Ln^4)\)
on the typical native \(p\) as in the repeated-slot estimate.

Let \(m_{C,u,j}\) be the actual number of source rows in this bin
with upper raw gap residue \(j\), and \(N_{u,j}\) the upper binary
raw-gap/score residue count from §1. Each choice of a true upper
pair fixes the exact lower score \(R=U-C\), with at most \(L\)
true pairs, so \(m_{C,u,j}\le L N_{u,j}\). Moreover
\(\sum_C m_{C,u,j}\le n^2 N_{u,j}\), since all possible true
opposite partial rows total at most \(n^2\) per actual upper chord.
Consequently
\[
\sum_{C,u,j}m_{C,u,j}^2
\le L n^2\sum_{u,j}N_{u,j}^2\ll L n^4.
\]
The same holds on the other shore. Inside each bin the additive
matrix \(e_p(ajk)\) or \(e_p(aj/k)\) acts on the two vectors of
gauge-weighted \(j,k\) fibres with norm at most \(\sqrt p\).
Cauchy over \((C,u)\) proves (3), without imposing raw-injectivity
pruning or factorization inside a four-root row. For the full
circle coefficient \(c_t\), the integrand \(e(\alpha t)\)
factors into source phase \(e(\alpha U)\) and target phase
\(e(-\alpha V)\), as does a first effective digit phase at depth
one. These are covered by the arbitrary unary gauges.
A general pairwise fifth dyad mask still need not have small
Fourier--Stieltjes norm.

This upper even covers source gauges chosen after a mode is selected.
Nevertheless a genuine-source-only square-root calibration does not
surpass it. On a true level-size \(U_0\) layer of moment \(T_0\),
a raw-alias-pruned bin has bounded mass per \(j\) fibre and the
above upper improves to \(L\sqrt p\,T_0/U_0\). If its per-prime
mass is \(T_0/p\) with degree \(R\asymp U_0/p\), independent target
signs and a source gauge produce only the unconditional benchmark
\(T_0/\sqrt{p U_0}\) by Khintchine. The ratio of these two
benchmarks is \(\sqrt{U_0}/p\le L n/p\), since a true exact
four-root level has at most \(Ln^2\) rows. No inference of a
contradiction on a superlinear bank follows from RMS alone.

## 3. A one-chord endpoint marker with a fifth-mask alternative

Use instead \(e_p(a x y)\) on the two endpoints of one actual
chord (the score endpoint form \(e_p(a f(x)f(y))\) works as well,
using \(N_{2,p}\)). A factorized endpoint weight on that marked chord
is permitted; more generally a full Fourier--Stieltjes chord-score
multiplier is permitted with its true measure norm \(A_U\).
The bound on the marked chord alone is \(L A_U n\sqrt p\) by the
ordinary finite bilinear operator, and its \(L^2\) norm is
\(L A_U n\) by exact physical score coefficients. A general
arbitrary bounded mask on the *marked* chord does not retain this
factorization. In particular the full \(c_U\) is permitted with
\(A_U=1\), but its dyad bound \(|c_U|\le\tau_U\) by itself is not a
proof of multiplier norm \(O(\tau_U)\).

The other upper chord also needs factorized endpoint weights, or
a chord-score Fourier--Stieltjes multiplier with true norm \(A_V\).
The projected upper quartet polynomial factors before averaging
the native residue filter into these two chord polynomials.
By Hölder its \(L^1\) norm is at most \(L A_U A_V n^2\).
Its sup norm is \(L A_U A_V n^2\sqrt p\): on the unmarked
opposing chord, the average over shifted angles of the absolute
product of its two endpoint Fourier sums is \(\ll Ln\) by
Cauchy and the typical score residue collision count. Integrating
the chord-score multiplier as a superposition of such shifts
preserves the bound at its actual measure norm. A general bounded
opposing-chord mask is not licensed by this argument. Thus the
projected polynomial's \(L^2\) norm is at most
\(L A_U A_V n^2p^{1/4}\).
The lower quartet on nonzero native lags has \(L^2\) coefficient
norm at most \(L\tau_R\tau_S\sqrt{T_8/P}\), by (1).
Consequently any lag-only weight of magnitude at most \(s\),
including a freely cut fifth dyad or its first-digit phase, gives
\[
 L s A_U A_V\tau_R\tau_S n^2 \sqrt{T_8}\,P^{-1/4}.
\tag{4}
\]
When \(A_U\le L\tau_U,\ A_V\le L\tau_V\), this has precisely the relative native
power saving \(\delta>1/2+3\beta/2\) after **all five** amplitudes
are compared. For the full original \(c_U,c_V\) with \(A_U=A_V=1\), the
comparison instead loses \(1/(\tau_U\tau_V)\); it may still be useful at
subpower-amplitude compact bands. The distinction between (3)
and (4) prevents a false arbitrary-mask argument.

## 4. Relation to the older literal scalar

With source gaps \(j,r\), target gaps \(k,s\), and units,
the established literal scalar factors exactly as
\[
I=C r^2s^4(q-1)\rho(\rho-1)(q\rho-1),\qquad
q=j/r,\quad \rho=k/s.
\]
Thus, for a nonprincipal multiplicative character \(\chi\),
and without the nonseparable alternate additive port \(H'\),
its genuinely two-sided kernel after absorbing unary factors is
\(\chi(q\rho-1)\). On \(\mathbb F_p^\times\) this is a multiplicative
convolution (after one inversion). Its complete operator norm is
at most \(\sqrt p\) by the usual Jacobi sums: the eigenvalues are
\(\sum_{x\ne0}\chi(x-1)\psi(x)\); the nontrivial Jacobi cases
have magnitude \(\sqrt p\) by the elementary Gauss identities,
and the trivial-character cases have magnitude at most one.
Hence fixed physical \((C,U\bmod p)\) bins can use
\(\sqrt p\|\rho_{\rm src}\|_2\|\rho_{\rm tar}\|_2\)
with the true ratio weights; any unary phases are allowed.
This does not help a sparse superlinear roster of size
\(R\ll\sqrt p\) even if all ratios are distinct, and does not
control the original mixed \((H',I)\) response. Formally changing
this kernel to the additive one in §1 is not justified.
