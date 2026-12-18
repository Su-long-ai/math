# A critical rational rectangle with an excluded prime interval

18 December 2026 UTC. **A local removal in the actual marked
receiver, not a bound for its complementary angles or for S01.**
The denominator scale below uses the actual stock and energy. The
angular majorant does not need the marked mass to be concentrated
in the accepted rectangle.

## 1. The true field and the admissible rectangle

Use the same good, old squarefree palette and high missing-prime
field as in [the strict singleton feedback](polylog-friable-energy-strict-singleton-band-feedback.md),
§4. At its actual height \(H\le V\), let \(L=\log V\), let \(A\)
be the old stock, and put \(N=|A|\), \(r(h)=r_{A-A}(h)\),
\(X=|F_A|^2\), and \(E=\int X^2\). Take a fixed macro range
\(\log H\asymp L\). Write \(J\subset[P,2P]\) for the actual
missing band, \(d(h)=\#\{p\in J:p\mid h\}\) for \(h\ne0\), and
\(e_A(h)=(r(h)-1)_+\). Let \(D\) be any subset of the actual
nonzero high-label rows \(d(h)\ge L^{.60}\), in particular the
unpaid thick rows. Set
\[
 T_D=\sum_{h\in D}d(h)e_A(h)^2,\qquad
 g(h)=\mathbf1_D(h)\frac{d(h)e_A(h)^2}{r(h)},
\]
with zero where \(r=0\). The original, same-stock identity is
\(\int\widehat g\,\overline X=T_D\), where
\(\widehat g(\theta)=\sum_h g(h)e(h\theta)\). By the good-palette
first-pair bound in the linked note, reduce its fixed constant if
necessary and write \(S=c_1 L^{.40}\log L\), so that
\[
 \sum_{h\in D}r(h)\ll N^2e^{-S},\qquad
 \sum_h g(h)\ll D_{\max}N^2e^{-S},\qquad
 \sum_h g(h)^2\le D_{\max}T_D,\qquad
 D_{\max}\le\log H/\log P\ll L .
\]
These facts are at this \(H\), with this \(J\) and this \(A\);
there is no replacement by a full inventory. The square inequality
uses \(0\le e_A/r\le1\) on occupied rows.

Put \(M_*=N^4/E\). Assume \(M_*\ge H^c\) for a fixed \(c>0\),
and fix \(0<\eta<c/10\). Define
\[
 Z_1=e^{L^{.02}},\qquad Z_2=H^\eta,\qquad
 R=\lfloor L^{.39}\rfloor .
\]
An accepted denominator \(e\) has **no prime factor in
\((Z_1,Z_2]\)** and has at most \(R\) distinct prime factors at
most \(Z_1\). Prime powers are allowed, with no bound on the size
of the entire \(Z_1\)-smooth part. This includes, for example,
the denominators with \(Z_2\)-smooth part at most \(Z_1\).
Take \(Q\le H^{O(1)}\) and \(B>0\) satisfying
\[
     \frac BH\le \frac{e^{S/4}}{M_*},
 \qquad \frac{BQ}{H}\le L^{.50}.                                \tag{1}
\]
Let \(\Omega\) be any measurable subset of the union of the arcs
of radius \(B/(eH)\) about any specified reduced fractions
\(a/e\) with accepted \(e\le Q\). The whole family can be shifted
by any one common angle. Then
\[
 \int_\Omega|\widehat g|^2\ll L^{.52} T_D+ E e^{-S},\qquad
 \left|\int_\Omega\widehat g\,\overline X\right|
      \ll L^{-.04}T_D+L^{.56} E .                              \tag{2}
\]
For \(BQ/H=O(1)\) the \(L^{.52}\) in the first estimate
can be replaced by \(L^{.02}\). The constants may depend on the
fixed macro range, \(c,\eta\) and the fixed first-pair constant.
The second bound comes by Cauchy against this very same \(X\),
whose full square norm is \(E\), then Young's inequality. In the
positive Mellin height integral this contributes a small fraction
of the true marked integral plus an additive term below the
\(L^{.622-\epsilon}X_{\cal B}\) budget for any fixed
\(0<\epsilon<.062\). The height integral of \(E\) is the old
strict integral plus already paid diagonal terms. It neither bounds \(T_D\) by itself
nor assumes that all of its angular representation lies in
\(\Omega\).

## 2. One variable-width positive majorant

Take a fixed nonnegative smooth bump \(\psi\) at least one
on \([-1,1]\), with compact support. For each of the accepted
denominators in the chosen menu use **all** reduced numerators
for the majorant, regardless of which actual numerators were
selected for \(\Omega\). For each numerator periodize
\(\psi(eH(\theta-a/e)/B)\), and sum to obtain \(\Phi\). This gives
\(\mathbf1_\Omega\le\Phi\) (before a common translation).
There is no disjointness assumption, and the \(e=1\) fraction
is \(0/1\). Because each denominator gives the same profile
for all its numerators, its exact Fourier coefficient is
\[
       \widehat\Phi(k)=\frac BH
             \sum_e \frac{c_e(k)}{e}\,
                   \widehat\psi\!\left(\frac{kB}{eH}\right).
                                                                  \tag{3}
\]
Here \(c_e(k)=\sum_{a\bmod e}^{*}e(ka/e)\) is the ordinary
Ramanujan sum, and \(\widehat\psi\) is the real-line transform.
No Ramanujan identity for a proper numerator subset is asserted.

For \(0<|k|\le2H\), use \(c_e(k)=\sum_{d\mid(e,k)}d\mu(e/d)\).
An actual eligible \(d\mid k\) has no prime in \((Z_1,Z_2]\)
and has at most \(R\) distinct small primes. The large-prime
part of \(|k|\) has total multiplicity \(O_\eta(1)\) above
\(Z_2\); therefore it gives \(O_\eta(1)\) divisor choices.
Among primes at most \(Z_1\) there are at most \(O(L)\) primes
to choose from in \(|k|\) and at most \(O(L)\) possible positive
valuations at each chosen prime. Summing up to \(R\) choices
costs \(\exp(O_\eta((R+1)\log L))\), even if some of those
powers in \(e\) are large. This counts divisors of the **actual**
alias \(k\), not all moduli from the prime interval. For each
\(d\), the full remaining positive weight
\(\sum_{e\le Q,\,d\mid e}d/e\) is at most \(1+\log(2Q)\).
It follows that
\[
      \sup_{0<|k|\le2H}|\widehat\Phi(k)|
               \ll \frac BH \exp(O_\eta(L^{.39}\log L)).          \tag{4}
\]
In particular no worst-case \(H^{o(1)}\) divisor factor is being
absorbed into a stretched-log estimate.

At \(k=0\) use \(\varphi(e)/e\le1\) in (3). The global integer
count (not a sum of separate dyadic volume allowances) gives
\[
 \widehat\Phi(0)\ll \frac BH
       \left(Q\frac{\log(2Z_1)}{\log Z_2}+Z_2^4\right).            \tag{5}
\]
For completeness, let \( {\cal P}=\{p:Z_1<p\le Z_2\}\), and
\[
 G=\sum_{\substack{r\le Z_2\\p\mid r\Rightarrow p\in{\cal P}}}
                     \frac{\mu(r)^2}{\varphi(r)} .
\]
Restrict its unrestricted Euler distribution further to
\(p\le Z_2^a\) with a sufficiently small fixed \(a>0\).
Under its normalized squarefree \(1/\varphi(r)\) weight each
prime is selected with probability \(1/p\). Thus
\(\mathbf E\log r=\sum_{Z_1<p\le Z_2^a}(\log p)/p
\ll a\log Z_2\), and at least half the weight has \(r\le Z_2\).
Here \(Z_1<Z_2^a\) for large \(L\) on the fixed macro range.
Mertens' product estimate gives \(G\gg\log Z_2/\log(2Z_1)\).
For the elementary Selberg bound, let \(Y_r=\mu(r)/(G\varphi(r))\)
on the full set of \(r\le Z_2\) having primes in \({\cal P}\),
zero otherwise (not just on the smaller Euler product).
Define \(\lambda_d/d=\sum_{d\mid r\le Z_2}\mu(r/d)Y_r\); then
\(\lambda_1=1\) and \(|\lambda_d|\le d/\varphi(d)\le d\) on
its squarefree support. Squaring \(\sum_{d\mid n}\lambda_d\)
majorizes the indicator of avoiding \({\cal P}\). Its main
coefficient is
\[
 \sum_{d,d'}\frac{\lambda_d\lambda_{d'}}{[d,d']}
    =\sum_r\varphi(r)\left(\sum_{d:r\mid d}\lambda_d/d\right)^2
    =G^{-1}.
\]
The floor errors are at most
\((\sum|\lambda_d|)^2\ll Z_2^4\). This proves (5) even for
the small denominators in the same rectangle. Condition (1)
and \(M_*\ge H^c,\ 4\eta<c\) make the contribution
\((B/H)Z_2^4\) power-small, so \(\widehat\Phi(0)\ll L^{-.48}\).

## 3. Off-diagonal and genuinely common labels

Expand the full positive majorant integral of \(|\widehat g|^2\).
Its diagonal is exactly \(\widehat\Phi(0)\sum g^2\).
Every other term uses \(k=h-h'\ne0\) and \(|k|\le2H\), so (4),
the actual first mass, and (1) give the error bound
\[
 \frac BH\,\exp(O_\eta(L^{.39}\log L))
          D_{\max}^2N^4e^{-2S}\ll E e^{-S}.
\]
Together with (5), and positivity for the true subset, this proves
the first part of (2). There is also a signed *exact-majorant*
identity: the diagonal of \(\int\Phi\,\widehat g\overline X\)
is exactly \(\widehat\Phi(0)T_D\), and its error is bounded
by (4) times \((\sum g)N^2\), hence by \(O(Ee^{-S/2})\).
Here \(\sum_h r(h)=N^2\) includes the genuine \(h=0\) of \(X\);
that term is off-diagonal because \(g(0)=0\). This sharper
signed statement is not a signed upper bound for an arbitrary
numerator subset.

If retaining common **actual** labels, let \({\cal Q}_j\)
be the squarefree products of \(j\) different primes of \(J\)
with \(j\le\min_{h\in D}d(h)\), and use
\(g_q(h)=g(h)\mathbf1_{q\mid h}/\sqrt{\binom{d(h)}j}\).
In \(\sum_q\int\Phi|\widehat g_q|^2\) the diagonal stays exactly
\(\widehat\Phi(0)\sum g^2\) and the \(h,h'\) off-diagonal has
additional coefficient
\[
 \frac{\binom{\#\{p\in J:p\mid h,\ p\mid h'\}}j}
           {\sqrt{\binom{d(h)}j\binom{d(h')}j}}\ \le 1 .
\]
So the same upper bound holds for this genuine sum of common-\(q\)
energies with no menu factor. In each such term \(q\mid k\)
and \(q\) has all primes below \(Z_1\); the part of \(k\) above
\(Z_2\) equals that of \(k/q\). This neither identifies different
labels nor replaces the unlabelled receiver by the common-label
sum. Even for a prime-denominator dyad there need not be extra
pointwise alias cancellation from the shared \(q\): for a true
bank product \(q\) and a large prime \(\ell\) in the dyad with
\(q\ell\le2H\), the kernel at \(k=q\ell\) has the literal term
\(c_\ell(q\ell)=\ell-1\). In the completely \(Z_2\)-rough
dyad with \(\ell\in(M,2M)\), every other eligible \(e\) has
\(c_e(q\ell)=\mu(e)\), whose aggregate contribution is smaller
by the sieve density there. For example, with \(M^2\gg H\),
\(B/H=1/M\) keeps the bump transform at the literal term close
to its nonzero value at zero. This is a kernel example, not a
claim that these two differences carry mass in the true stock.

A common real translation of every window multiplies (3) by
a unit phase and leaves (4) and (5) unchanged. Thus (2) is
uniform for actual translated subsets, and Jensen allows a
fixed normalized average of translations of \(\widehat g\)
in the first bound. No assertion is made about choosing
rotations pointwise as a function of the test angle.

## 4. Exact scale and what remains

In a single dyad \(e\asymp M\), physical widths \(O(M^{-2})\)
are the special case \(B\asymp H/M\). One may take \(M=M_*\)
(or a factor \(e^{-S/4}\) below it within (1)). The full critical
rectangle \(Q\asymp M_*, B\asymp H/M_*\) is also allowed;
one does not pay a count of denominator dyads. This is wider
than the [high-label narrow rational restriction](polylog-friable-energy-high-missing-rational-arc-restriction.md)
on these accepted denominators: it does not require an extra
\(Q_j\) in the reciprocal arc width or a small missing support
in each denominator.

The [old unmarked boxes](polylog-friable-energy-fourth-arc-boxes.md)
only force approximate Dirichlet parameters in terms of a
fixed exponent with slack; they do **not** force a compatible
denominator or an exact pointwise cutoff \(N^4/E\). For example,
when \(N=H^{1/3+o(1)}\) and \(E=H^{.748+o(1)}\), the present
\(M_*=H^{.585333\ldots+o(1)}\) is not \(H^{7/12}\).
Keeping the old \(e\asymp H^{7/12}\), \(B\asymp H^{5/12}\)
costs the fixed factor \(H^{.002+o(1)}\) in the nonzero-alias
ledger at those stock sizes; it cannot be paid by \(e^{-S}\).
There is no claim that the original angle receiver uses
only these rational profiles, that its Dirichlet denominator
avoids the excluded prime interval, or that any other part
of its angles is paid here.

## 5. An early actual prefix also reaches the fixed \(7/12\) scale

This is only a time-restricted application to the same accepted
denominator family. Use the
[random arrival order](polylog-friable-energy-private-mellin-random-order.md#the-relative-projection-average-with-a-random-order)
in which **all** allowed primes have independent uniform arrival
times and the initial prime palette is empty. The arrival condition
for a particular absent prime is already handled by the original
relative ledger. Fix a macro lower end \(H\ge V^\gamma\) with
\(\gamma>0\) fixed. Jointly for the same arrivals up to
\(t_0=L^{-.003}\), we claim outside an event with probability
\(O_A(e^{-AL})\) for every fixed \(A>0\) that
\[
                         N_{\mathcal B(t)}(H)\le H^{.3325}
                 \quad(t\le t_0,\ H\ge V^\gamma).              \tag{6}
\]
Indeed take \(\sigma=.332\) and
\(W_t=\sum_{p\in\mathcal B(t)}p^{-\sigma}\). The prime bound by
partial summation gives
\(\sum_{p\le y}p^{-\sigma}\ll L^{1.002}/\log L\).
For any fixed \(J_0>0\), independence at \(t_0\) gives
\[
 \log\mathbf E e^{J_0 W_{t_0}}
  \le t_0\sum_{p\le y}(e^{J_0 p^{-\sigma}}-1)
  \ll_{J_0} L^{.999}/\log L .
\]
Choose \(J_0\) so that \(J_0(.0005\gamma)>A+1\).
Markov then bounds the event \(W_{t_0}>.0005\gamma L\)
by the stated probability. On its complement
\(W_t\le W_{t_0}\) for every realized earlier prefix.
The actual squarefree Euler upper
\(N_{\mathcal B(t)}(H)\le H^\sigma\prod_{p\in\mathcal B(t)}(1+p^{-\sigma})
\le H^\sigma e^{W_t}\) proves (6) at every such \(H\). No
replacement by an expected inventory or by a full initial seed
palette is used.

Now use precisely \(Q\asymp H^{7/12}\), \(B\asymp H^{5/12}\)
and the true widths \(B/(eH)\), with \(\lambda=.748\) in the
original height integral. The kernel and volume estimates (4)
and (5) still hold pointwise, for example with \(\eta=.01\).
This application does not need (1), an energy lower bound, or
the good-palette first-pair estimate: simply use the actual
\(\sum |g|\le D_{\max}N^2\), even for an arbitrary subset of
nonzero rows. On the event (6) the nonzero alias part of the
\(|\widehat g|^2\) integral is at most
\[
    H^{-7/12}\exp(O(L^{.39}\log L))D_{\max}^2H^{4(.3325)} .
\]
Its full macro height integral, against \(H^{-.748}dH/H\), is
\(O(V^{-c_\gamma})\) for some \(c_\gamma>0\), since
\[
                   4(.3325)-7/12-.748=-1/750.
\]
The diagonal contributes at most \(O(L^{.02})\) times the
macro height integral of \(T_D\). Cauchy on the original
height and angle measure, with the full \(\int E\ll X_{\cal B}\),
then gives the angular contribution at most \(O(L^{-.04})\)
times that same \(T_D\)-integral plus \(O(L^{.06}X_{\cal B})\).
This remains a bound on the specified true arcs and their
subset domains, not a bound on the complete marked term.

On the bad Euler event keep the original positive estimate
(7) of [the strict feedback note](polylog-friable-energy-strict-singleton-band-feedback.md#4-a-relative-squarefree-progression-bound-pays-the-thin-part-of-5)
without an angular split. The bound is already divided by the
actual \(X_{\cal B}\); its worst size is
\(O(L^{(11-3\lambda)/8})\), and \(dt/(1-t)\) has bounded
density for \(t\le t_0\). Equivalently, conditioning on a
particular prime being absent increases the event bound by at most
\((1-t)^{-1}\le2\) on this range. Therefore the bad contribution is
negligible in the true random-order normalization. Below
\(L^{-.11}\) the old ledger pays the entire early increment
already. The newly useful time interval is
\(L^{-.11}\le t\le L^{-.003}\), only for the accepted
denominators and macro heights. Nothing here pays the
general fixed \(7/12\) rectangle in later palettes.
