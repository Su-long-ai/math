# Native dilation aliases and near-unwrapped double marking

2026-12-15 UTC. **Exact positive covers, improved precision
receivers and genuine guardrails, not a global energy upper.**
The original frozen \(y=(\log T)^{3/2}\) is kept throughout.

## 1. An exact first-root factor removes the late diagonal assumption

Use one actual squarefree mark \(q\asymp Q\) of the fourth
root \(d=qv_4\), as before in the proper private-palette sector.
At the original equality \(a+b=c+d\) the true signed integer
gap \(h=b-c\) satisfies \(a\equiv-h\bmod q\), with both unit.
For a positive cover of the first stock take genuine factors
\(a=u v\) with \(u\le yZ,\ v\le T/Z\) (or fill with 1
when exhausted). Let \(B=T^{o(1)}Z^{1/3}\) be the early
stock size and \(b_u\) its normalized nonnegative weights
with \(b_u\ll T^{o(1)}Z^{-1/3}\).
This product enlargement is made in a positive congruence
count, not a pointwise Fourier majorization.
Let \(C_v\) read the short v-stock in \(U_q\), and
\(R_\chi=\sum_{h,\ (h,q)=1}r(h)\overline{\chi(h)}\), with
\(r(h)\) the literal two-root gap ledger and \(r(0)\) excluded.
The high, full-primitive conductor part then pairs
\(C_v(\chi)\), \(\widehat b(\chi)\), and \(R_\chi\) exactly
(with the unit sign from \(a\equiv-h\) and corresponding conjugations).
Cauchy pays this part per q by
\[
 B\sqrt{L_v(q)D(q)},\quad
 D(q)=\varphi(q)^{-1}\sum_{\chi\ {\rm full\ primitive}}
                 |\widehat b(\chi)|^2|R_\chi|^2,
\quad
 L_v(q)=\varphi(q)^{-1}\sum_\chi |C_v(\chi)|^2.                   \tag{1}
\]
There is no rare-character Markov loss in (1).
Taking \(Z=T^{5/8}\) and \(Q=T^{3/8+\epsilon}\) makes
v literally shorter than q, so \(L_v\ll T^{1/8+o(1)}\)
by injection. The high-conductor outer bound is
\(T^{19/48+\epsilon/3+o(1)}\sqrt{\mathbb E_qD(q)}\).
To pay this contribution it suffices to prove
\(\mathbb E_q D(q)\ll T^{17/24-2\epsilon/3-\delta}\)
for fixed \(\delta>0\), on the same actual bank.
Other imprimitive conductors remain separate; this threshold
does not alone prove the whole energy estimate.

The exact integer zero-alias component of the full moment
(and an upper bound for that component of \(D\)) is
\[
 D_0=\sum_{u,v}b_u b_v\sum_{uh=vh'\ne0}r(h)r(h')
                         \ll T^{o(1)} Z^{-1/3} E,\qquad
 E=\sum_h r(h)^2.                                               \tag{2}
\]
The squared expansion before renaming gaps uses \(uh'=vh\),
which is the same sum. For the proof let \(g=(u,v)\), and
\(B_l=\sum_{l\mid h,\ h\ne0}r(h)^2\).
The inner sum is at most \(\sqrt{B_{u/g}B_{v/g}}\).
Drop the primitive restriction after grouping g, bound each
g-term by
\[
      \left(\sum_{g\mid u} b_u\sqrt{B_{u/g}}\right)^2
          \le \left(\sum_{g\mid u}b_u\right)
              \left(\sum_{g\mid u}b_u B_{u/g}\right).
\]
The first factor is \(T^{o(1)}g^{-1/3}\) by the
actual short smooth quotient count. The second is at most
\(T^{o(1)}Z^{-1/3}E\) by the true divisor count on each h.
The sum of \(g^{-1/3}\) over actual smooth g is subpower
by the frozen Euler product. Alternatively write \(h=d a,h'=d b\) primitively, so
\(u=k b,v=k a\). At \(\max(a,b)\asymp J\) their kernel
row and column sums are \(T^{o(1)}Z^{-1/3}\): each edge
has weight \(T^{o(1)}Z^{-1/3}J^{-1/3}\), and a row
has divisor-many a and at most \(T^{o(1)}J^{1/3}\) values b.
Schur gives (2) even without normalizing the early mass.
Thus (2) on the critical
\(\beta=3/4\) scale is \(T^{13/24+o(1)}\), leaving
nearly \(1/6\) of power room. Without assuming any E upper,
its outer expense is \(T^{7/24+\epsilon/3+o(1)}\sqrt E\),
absorbable compared with a putative \(E\ge T^{3/4-\delta}\)
for small fixed \(\epsilon,\delta\). Only **signed, nonzero**
\(uh-vh'=j q\) aliases remain in (1).
For squarefree q the exact primitive character kernel on
each unit product pair is the product over \(p\mid q\)
of \((p-1)\mathbf1_{uh=vh'\bmod p}-1\), divided by
\(\varphi(q)\). The sign must not be erased: the uncentered
total contains the large principal gap contribution.
Commonly dilating both true sides gives original energy
only when equal short factors are reassigned to both
sides, paying \(\sum b_u^2\); that exactly cancels the
formal gain from (2), unless there is additional positive
cross-dilation supply.

## 2. The local Jacobi phase is exactly a Gauss correlation

For actual real unit stocks \(w_2,w_3\), put
\(C_i(\alpha)=\sum_x w_i(x)\alpha(x)\) and
\(A_i(\alpha)=\tau_q(\bar\alpha)C_i(\alpha)\).
For each full-primitive \(\chi\),
\[
 R_\chi=\frac{\bar\chi(-1)\tau_q(\bar\chi)}{q\varphi(q)}
                  \sum_\alpha A_2(\alpha)\,
                              \overline{A_3(\alpha\chi)}.         \tag{3}
\]
This uses the exact local identity
\(J(\bar\alpha,\bar\chi)
=\tau(\bar\alpha)\tau(\bar\chi)
  \overline{\tau(\overline{\alpha\chi})}/p\);
it holds also when \(\alpha=1\) or \(\alpha\chi=1\).
For the latter use \(J(\psi,\bar\psi)=-\psi(-1)\)
and \(\tau(1)=-1\). CRT Gauss scaling cancels.
Thus averaging standalone Jacobi phases cannot be used
as if independent of real coefficients. Odd characters
do vanish when the two gap stocks coincide, but this is
not a fixed-power cardinality gain.

There is a genuinely smooth **uniform-decoration obstruction**
to a pointwise improved \(D(q)\). Let both gap stocks be the
same true unit stock A of size N, and let \(M\) be its
number of ordered pairs with unit difference modulo q.
Put \(Q_\chi(a)=\sum_h r(h)\bar\chi(h)e_q(ah)\).
For every even \(\chi\),
\(\mathbb E_a|Q_\chi(a)|^2\ge M^2/\varphi(q)\)
by complete additive Parseval and residue Cauchy.
For arbitrary nonnegative spectral weights \(\lambda_\chi\)
on even full-primitive modes choose a common a with this
lower bound in weighted norm. Real positive weights
\(w_\theta(x)=1+\epsilon_0\cos(2\pi a x/q+\theta)\)
give, after exact \(\theta\) averaging, the old gap vector
plus \((\epsilon_0^2/2)Q_\chi(a)\): symmetry of the
literal h-ledger and even \(\chi\) converts cosine to the
same complex sum. The triangle inequality gives either
the original stock or one such decor on the **same true
roots** with
\[
  \sum_\chi\lambda_\chi|R_\chi|^2
       \gg \epsilon_0^4 M^2\varphi(q)^{-1}
                                         \sum_\chi\lambda_\chi. \tag{4}
\]
One can take \(\lambda_\chi=|\widehat b(\chi)|^2/\varphi(q)\)
for a genuine positive early smooth stock of size
\(Z^{1/3+o(1)}\) with spectral mass at least \(Z^{-1/3-o(1)}\)
on those modes: Bernoulli thinning of a true unit stock
gives the diagonal contribution in expectation, and the
negligible size tails are excluded. Native odd q with
\(M\ge T^{-o(1)}N^2\) exist in an exponent-full mark bank:
each true nonzero difference and endpoints forbid at most
\(O(\log T/\log\log T)\) top primes; random genuine
mark selection avoids them at subpower expense.
At \(\nu=3/8+\epsilon,\ Z=T^{5/8}\), (4) thus permits
\(D(q)\ge T^{3/4-\epsilon-o(1)}\), above the
pointwise receiver's exponent. The first leg can be an
actual positive product \(u v\) throughout. The other
two legs' weights are modulus-adaptive, nonfactorized
decorations; this does **not** contradict a signed
bank estimate on the actual fixed smooth stocks.

## 3. Two high private marks give a different native no-wrap chart

Take actual coprime squarefree marks \(b,c\) at heights
\(B=T^\sigma,C=T^\tau\), \(\sigma+\tau<1\), from the two
right roots, and write \(x_3=b z,\ x_4=c w\). Remove
subpower fixed factor primes from the marks after
the true private-palette reduction. On the original
equality \(s=x_1+x_2\) is unit at b and c and
\[
                w\equiv \bar c s\bmod b,\qquad
                z\equiv \bar b s\bmod c.
\]
Keeping the actual shorter smooth w and z, both residue
conditions are a positive relaxation on the same source.
Their exact Mellin expansion uses the product of one
short coefficient at \(\chi_b\), one at \(\chi_c\), and
\(R_{\chi_b\chi_c}\) on the *same physical s-ledger*
(up to orientations and fixed unit phases).
For \(q=bc=T^{1-2\epsilon+o(1)}\),
\[
                   \varphi(q)^{-1}\sum_{\chi}|R_\chi|^2
                       \ll T^{2\epsilon+o(1)} E               \tag{5}
\]
unconditionally: at most \(O(1+T/q)\) actual s-lifts
per class, then Cauchy. No literal gap variance premise
from the single-mark chart is needed.

For an exact \(d\mid b\) conductor component of the unit
w-stock, expand the signed local kernel
\(\prod_{p\mid d} ((p-1)\mathbf1_{w=w'\bmod p}-1)\).
The AP cap on its actual residue counts gives the uniform
pointwise bound
\(T^{o(1)}(T/C)^{1/3}d^{2/3}/B\).
The arbitrary other z-leg has true AP cap
\(T^{o(1)}(T/(BC))^{1/3}\).
Summing over both actual mark banks and early x roots
pays all terms with a b-conductor up to \(T^\kappa\) at
cost \(T^{4/3-\sigma-\tau/3+2\kappa/3+o(1)}\),
and symmetrically on c. Both principal coordinates
alone cost \(T^{4/3-\sigma-\tau+o(1)}\).
In particular \(\sigma=\tau=1/2-\epsilon\) pays
any one component below \(T^{1/8-2\epsilon-\delta}\).
Here the excluded components can be bounded inside
one signed expansion by triangle, using the original
positive other leg, and subtracting their intersection
which also obeys the same bound.

The remaining double high component is not yet
bounded below target. With almost-injective cofactor
rows and true (5), plain Cauchy gives roughly
\(T^{7/8+O(\epsilon)}\) at \(E=T^{3/4}\);
one needs fixed extra decorrelation, not an assertion
that the two actual independent CRT axes diagonalize
the same physical s-ledger. Independent early dilation
tests on the two axes may help, but must pay their
nonzero aliases rather than replacing s by a new sample.


## 4. A real weighted sixth receiver, with its native cones paid

There is also a complete real formulation needing neither
Mellin-weight stability nor an independent ordinary mark.
At a fixed-cutoff extremizing height \(T\), write
\(F(t)=\sum_{a\in\mathcal S(T;y)}e(at)\),
\(E=\int|F|^4\), and \(N=|\mathcal S(T;y)|\).
Choose \(Q=T^\nu\), a full true mark bank \(\mathcal Q\)
in \([Q,yQ]\) of size \(K=Q^{1/3+o(1)}\), and
\(V=\mathcal S(T/Q;y)\), \(M=|V|\).
Positive covering of one largest root \(qv\) and the
actual Cauchy over its first physical partner yield
\[
 E^2\ll K^2 N\cdot \mathbb E_{q\in\mathcal Q}
          \int_0^1 |F(t)|^4 |F_V(qt)|^2\,dt .                   \tag{6}
\]
The sector with all roots below Q is absorbed by the
extremizer envelope before choosing the mark. For fixed
q, freeze one of the three long roots in the physical
equation; the second moment of the remaining genuine
three-variable difference ledger is the displayed
weighted integral. Cauchy then sums the actual marks.
A realization by ordinary-prime dilation and large sieve
on that ledger gives no better than (6).

Center the marked coefficient
\(G(t)=\mathbb E_q|F_V(qt)|^2-M\).
The same literal dilation estimate (2) gives, unconditionally,
\[
             \|G\|_2^2 \ll T^{o(1)}Q^{-1/3}E(V).               \tag{7}
\]
At the \(3/4\) scale and \(\nu>1/5\) this RMS is
strictly below M using the frozen envelope. But the
integral in (6) is weighted by the actual \(|F|^4\);
unweighted variance cannot be applied without a loss.

The own native cofactor principal cones of q **are paid**
inside (6). For \(|u|\ll 1/T\),
\[
 q^{-1}\sum_{a\bmod q}|F(a/q+u)|^4
                 \ll T^{4/3+o(1)}q^{-1/3}
\]
by true AP Parseval and \(|F|\le N\), uniformly in this
literal real u. Multiply by \(M^2\), sum over the
actual centers and integrate the width \(O(1/T)\).
Averaged contribution \(\ll T^{1+o(1)}\) is already
sufficient in (6) for any \(\nu<1/4\).
The same bound with an extra \(R^{5/3+o(1)}\) pays the
cofactor cones \(q t\) within \(O(q/T)\) of \(a/r\),
\(r\le R\): for each r there are at most qr centers,
use the same AP estimate at qr and sum \(r^{2/3}\).
Choose a small fixed power \(R\) with margin if desired.

A remaining sufficient statement is \(\ll T^{1+o(1)}\)
for the weighted integral outside these cones (or
\(\ll ME\,T^\kappa\) with \(\kappa<1/12-\nu/3\)).
An \(L^{2m}\) near-RMS upper for the remaining
centered average, if proved for large fixed m **after
paying every omitted weighted peak**, would also suffice:
Hölder against \(|F|^4\) costs
\(E^{1-1/(2m)}N^{2/m}\); using
\(E(V)\le E Q^{-\beta}\) in (7) then gives a leading
self-bound exponent \(2/3+\nu(1-\beta)\) as \(m\) grows.
This is not a claim about actual high moments. Raw
\(\|G\|_{2m}\) already sees \(G\asymp M^2\)
on a length \(T^{-1}\) interval at zero, and the
omitted peak ledger must be kept on the same F.

With two high marks from §3, one may also test
two independent positive early multipliers in
the two CRT coordinates. Exact literal coincidences
of the two dilation equations are paid by (2);
if just one is exact, the other coordinate's
primitive kernel and a genuine short-factor AP cap
still give the other normalized dilution gain.
One must not charge that gain without the
coefficient cost: incorporating both multipliers
as unnormalized product factors of the original
cofactors adds the product of the square roots of their masses
to the outside Cauchy factor, exactly canceling the
real-diagonal improvement. A rare-frequency test
with unchanged short coefficients instead leaves
a genuinely signed, both-nonzero alias problem.

[Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49667780548/job/152983405106)
checked 16 Pell norm identities, 56 elliptic points, 8,810
factor-split congruences, 254 two-mark residue hits, 42,800
weighted actual scaled-gap collisions, 360 Jacobi identities,
and 40 same-stock real-positive modulation identities.
Finite tests are not the asymptotic dispersion estimate.

A [six-scale literal ledger](polylog-friable-energy-native-signed-alias-ledger.md) now measures the same signed alias residual and actual native cubic numerically, separating exact real and genuinely wrapped parts. It is finite evidence only.


## 5. One centered bound would pay *all* multiplicative conductors

In the same actual one-mark chart, split off only the principal
of \(U_q\), rather than first retaining only full primitive
characters. Set
\[
 D_{\rm cen}(q)=\varphi(q)^{-1}\sum_{\chi\ne 1}
                         |\widehat b(\chi)|^2 |R_\chi|^2.
\]
This is exactly
\(\sum_{s\in U_q}|\sum_u b_u r_q(us)-\bar r_q|^2\),
where \(r_q\) is the folded literal unit-gap count and
\(\bar r_q\) its unit mean. The identity keeps every
imprimitive nonprincipal character. Its literal zero-alias
term is \((1-1/\varphi(q))D_0\) with the same unit guards.

The principal cubic alone is at most
\(T^{1+o(1)}/Q\) per q, because the actual independent
positive product root stock and the two gap roots each
have mass at most \(T^{1/3+o(1)}\).
Thus its full-bank cost is \(T^{1-2\nu/3+o(1)}\),
\(\nu=3/8+\epsilon\). The same late injection and Cauchy
as in (1), now only excluding that principal, give on
each energy-retaining private chart
\[
  \text{marked true energy}\ll
       T^{3/4-2\epsilon/3+o(1)}
       +T^{19/48+\epsilon/3+o(1)}
                        \sqrt{\mathbb E_q D_{\rm cen}(q)}.
\]
In particular a bound \(T^{17/24-2\epsilon/3-\delta_0}\)
on the **all-nonprincipal** bank variance, uniform in
the true retained stock and fixed subpower scalar chart,
would suffice for the original strict power margin after
the previous energy rebase/trim. This is stronger than
(1) on primitive modes only; it eliminates a separate
imprimitive-conductor assumption by requiring the
one centered variance on the original data.

See the [actual palette and alias-menu analysis](polylog-friable-energy-valuation-palette-boundary.md) for inexpensive literal quotient sectors and the true relative-ratio restriction in the double rare test. It does not assume native divisors are independent of those quotients.

### Fixed imprimitive-core limitation

The [fixed genuine-substock construction](polylog-friable-energy-native-fixed-substock-obstruction.md) exceeds the centered second-moment threshold on a whole exponent-full modulus bank with only one common stock construction, using a fixed polynomial imprimitive core. It does not contradict the full unweighted stock, and the named mode is already below target in the **direct signed cubic**. Do not attempt the all-nonprincipal variance uniformly on these generalized positive substocks. The literal large shared-gcd parts and an exact additive full-residue variance upper are also recorded there.
