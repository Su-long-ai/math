# Common pulled-back centres of genuine critical rotations

18 December 2026 UTC. **An angular subregion of the actual
singleton receiver, not an assertion that the receiver has a
rational certificate or that the different-centre part is paid.**
The two common-centre cases below are disjoint in arithmetic
origin. In particular, repeating a pulled-back centre does not
require the receiving prime to divide its denominator.

## 1. Which centre repeats

Fix a genuine macro height \(H\ge V^\gamma\), \(\gamma>0\)
fixed, and real box sizes \(Q\asymp H^{7/12}\), \(B\asymp
H^{5/12}\). Use the same physical width \(B/(eH)\) as in
[the original boxes](polylog-friable-energy-fourth-arc-boxes.md).
Take a genuine receiving band of primes \(p\in J'\subset[P,2P]\)
with \(P\ge L^{1.30}\), \(L=\log V\), and \(P\ll L^{3/2}\).
Let \(e\) be the actual reduced denominator of a witness to an
angle \(\theta+u/p\), with \(e\) in a fixed dyad \([cQ,CQ]\).
After subtracting \(u/p\), write this rational centre as the
reduced \(a/D\). The **original anchor** \(\theta\) then lies
within \(B/(eH)\le w=C'B/(QH)\) of \(a/D\).

* If \(p\nmid D\), a nonzero \(u\) gives \(e=pD\) and \(u=0\)
  gives \(e=D\). Two different nonzero rotations can therefore
  have precisely the same pulled-back centre with
  \(D\asymp Q/p\). All such anchors are in the **one common**
  union \(\Omega_L\) of windows of radius \(w\) at distinct
  reduced centres of denominator \(D\le C Q/P\). The width
  here is \(B/(pDH)\) on the exact arc, not \(B/(DH)\).
* If \(p\mid D,\ v_p(D)\ge2\), every rotation preserves \(D\).
  If \(v_p(D)=1\), precisely one residue of \(u\bmod p\)
  cancels \(p\), giving \(e=D/p\), and the others give \(D\).
  Repetition inside this fixed dyad requires \(D\asymp Q\);
  the single high-mother case \(D\asymp pQ\) can only supply
  one rotation and is not claimed here. For the repeated
  case enlarge to \(E_p\), the windows of the same radius \(w\)
  around **all** actual reduced centres with \(D\in[cQ,CQ]\)
  and \(p\mid D\).

The radius in both enlargements is an upper bound on the true
rotated radius. They are applied only after locating the actual
original anchor. In particular these definitions do not assert
that \(\Omega_L\) is invariant under a rotation. Starting from
\(E_p\), however, a \(p\)-rotation stays in \(E_p\) or goes to
\(\Omega_L\) by the one cancellation. With the normalized
rotation operator \(\mathcal U_p\), this gives
\[
                \mathcal U_p\mathbf1_{E_p}
                      \le \mathbf1_{E_p}+\mathbf1_{\Omega_L}.  \tag{1}
\]
For a fixed \(\theta\), distinct candidate centres of denominator
\(\le C Q\) have spacing \(\gg Q^{-2}\); thus there are
\(O(1+BQ/H)\) within \(w\). Each denominator \(\asymp Q\)
has at most \(O(\log Q/\log P)\) of our band primes. Consequently
\[
 \sum_{p\in J'}\mathbf1_{E_p}(H,\theta)
      \ll \min(m,D_{\rm lit}),\qquad m=|J'|,\qquad
 D_{\rm lit}=C''L/\log P                                      \tag{2}
\]
at these fixed box sizes. The constant in \(D_{\rm lit}\) also
allows the ordinary divisor count of a nonzero gap \(|h|\le H\).
The statement allows different primes to share a centre
(and indeed \(p,q\) can both raise a low mother).

## 2. Positive low-mother removal on the original frequencies

For any actual trigonometric polynomial \(Z\) of frequencies in
\([-H,H]\), the additive large sieve at the **mother centres**
has constant \(O(H+(Q/P)^2)\). A single common offset of all
these centres just twists each coefficient by a unit phase.
Integrating the resulting evaluation estimate over
\(|\beta|\le w\) therefore proves
\[
 \int_{\Omega_L}|Z|^2\ll
       \left(\frac BQ+\frac{BQ}{HP^2}\right)\int |Z|^2
       \ll P^{-2}\int |Z|^2.                                  \tag{3}
\]
Here \(B/Q\asymp H^{-1/6}\) and macro \(H\) makes this smaller
than \(P^{-2}\). Positivity covers arbitrary actual numerator
subsets, with no disjointness needed. This is a direct bound on
the **untranslated original \(\theta\)**. Folding all shifted
preimages by \(p\theta\) instead would change the width and
does not prove (3). No condition on the mother's middle prime
factors or on the number of its missing-band primes is used.

For example use the [strict receiver's actual marked rows](polylog-friable-energy-strict-singleton-band-feedback.md).
At the same old stock and height let \(r(h)=r_{A-A}(h)\),
\(X=|F|^2\), \(E=\int X^2\), \(\mathscr D\subset\{h\ne0\}\)
an actual row set, and \(e_A=(r-1)_+\) on its occupied rows.
Take \(f=\mathbf1_{\mathscr D}\sqrt{d(h)}\,e_A\),
\(g=\mathbf1_{\mathscr D}d(h)e_A(h)^2/r(h)\) (zero when
\(r=0\)), so \(T_{\mathscr D}=\|f\|_2^2\) and
\(\|g\|_2^2\le D_{\rm lit}T_{\mathscr D}\). Both polynomials
have actual frequencies in \([-H,H]\). The true local positive
\(f\)-norm loses \(O(P^{-2})\). The mixed pairing \(g\) against
the original \(X\), on any such actual low-mother mask, is at
most \(O(P^{-1}\sqrt{D_{\rm lit}E T_{\mathscr D}})\) by Cauchy.
On the macro Mellin integral the same Cauchy inequality applies
with the height integrals. Then Young gives
\(O(L^{-.04})\mathcal T_{\mathscr D}+O(L^{-1.56})X_{\mathcal B}\),
using \(P\ge L^{1.30}\) and the actual
\(\int E\ll X_{\mathcal B}\) from that note. The original
\(T_{\mathscr D}\) is not replaced by an approximate stock.

## 3. Feed both anchors into the actual double-centred term

Use the [medium](polylog-friable-energy-singleton-rich-cycle-centering.md)
and [thick](polylog-friable-energy-singleton-balanced-thick-orbits.md)
receivers with the same notation \(X=|F_{H,\mathcal B}|^2\),
\(K_p=F_{H/p,\mathcal B}(p\theta)\),
\(d\mu=H^{-\lambda}dH/H\,d\theta\),
\(M=\int X^2d\mu\), and the original nonnegative amplitude
partition \(Y_j=f_j(X),\ \sum_jY_j=X\). Let
\(Z_0=\int N(H)^2H^{-\lambda}dH/H=V^{o(1)}\) be the
literal diagonal. The real height substitution gives
\(\int |K_p|^4d\mu\le p^{-\lambda}M\). A macro restriction
and any original masks only decrease these positive integrals.

First form the old signed double-centred expression with its
original masks and normalized actual menus. **Only then**
restrict to an anchor in \(\Omega_L\) or in \(E_p\); these
are masks on the original \(\theta\). No new centering
identity is used on those restricted domains. For upper
bounds take absolute values, expand the two projections, and
use the original \(Y_j\ge0\). The unshifted and single-\(p\)
pieces are independent of \(q\), so the actual menu weights
sum to one before they are bounded. For the other two pieces
use \(Q_0^{-1}\sum_{q\in J'\setminus\{p\}}\) as a **positive
upper bound**, where \(Q_0\) is the established lower bound
for the actual menu. Summing the original amplitude layers
then costs \(\sum_jY_j=X\), not a number of amplitudes.
The shifts are never applied to the original menu or mask.
The true projection bounds are
\[
 \begin{split}
 \sum_q\int(\mathcal U_q X)^2d\mu&\le D_{\rm eff}M+mZ_0,\\
 \sum_{p\ne q}\int(\mathcal U_p\mathcal U_q X)^2d\mu
                         &\le D_{\rm eff}^2M+m^2Z_0,\qquad
 D_{\rm eff}=\min(m,D_{\rm lit}).
 \end{split}                                                   \tag{4}
\]
These use literal nonzero \(h\), where the exact Fourier
projection selects \(q\mid h\) or \(pq\mid h\). Short
nonzero differences are included with the same divisor cap.
The true \(h=0\) of \(X\) is recorded separately in (4).

For clarity the table gives bounds on the four positive
pieces **after dividing by the same actual \(M\)**, ignoring
the separately noted \(Z_0\) terms. Write \(a=C P^{-2}\)
for the bound in (3). A common factor \(C P^{-\lambda/4}\)
is omitted in the table.
\[
\begin{array}{c|cc}
  &\text{original }\Omega_L\text{ anchor}
  &\text{original }E_p\text{ anchor}\\ \hline
 X & m a^{3/4} & m^{1/4}D_{\rm eff}^{3/4}\\
 {\cal U}_pX & m^{1/2}a^{1/4}D_{\rm eff}^{1/2}
               &m^{1/4}D_{\rm eff}^{3/4}\\
 {\cal U}_qX & m^{3/2}a^{1/4}D_{\rm eff}^{1/2}/Q_0
               & m^{3/4}D_{\rm eff}^{5/4}/Q_0\\
 {\cal U}_p{\cal U}_qX & m a^{1/4}D_{\rm eff}/Q_0
               & m^{3/4}D_{\rm eff}^{5/4}/Q_0
\end{array}                                                     \tag{5}
\]
To see the crucial rare-anchor estimates, for the
\(\mathcal U_pX\) piece use Jensen and (1):
\(\sum_p\int\mathbf1_{E_p}(\mathcal U_p X)^2d\mu
\ll(D_{\rm eff}+ma)M\ll D_{\rm eff}M\) for \(m\ge1\).
For the \(\mathcal U_q X\) piece, after the positive menu
enlargement, first sum the rarity bound (2) over \(p\)
at the **unmoved** \(\theta\). The third squared Hölder factor
is bounded by \(C D_{\rm eff}\sum_q\|\mathcal U_qX\|_2^2/Q_0\).
For the two projections, instead drop the mask in that factor
and use the second inequality of (4) with the same \(Q_0^{-1}\).
The other two factors in the \(q\)-pieces, before fourth
roots, are at most \(m^2P^{-\lambda}M/Q_0\) and
\(C mD_{\rm eff}M/Q_0\). This proves the rare column by \(4,4,2\)
Hölder. For the common low anchor replace the second factor
by \(m^2aM/Q_0\), and for single \(q\) use
\(m\sum_q\|\mathcal U_qX\|_2^2/Q_0\) in the third.
These give exactly the lower two entries of the low column;
the first two use (3) and the single-prime case of (4).
This uses no assertion of rarity for \(q\)-shifted masks.

The omitted diagonal terms have a factor \((Z_0/M)^{1/2}\)
in the normalized inequalities. Their remaining size is
polynomial in \(L\) times a positive power of \(m\), with the
actual \(Q_0\) and \(m\ge2\) when a \(q\)-menu is used. In
particular replacing the menu lower bound by \(c m\) retains
a positive power of \(m\) also in the diagonal terms. After
the existing \(M\ge V^\zeta\) stage they are negligible.
The old small-\(M\) log ledger is unchanged. One can use the
original positive \(X\) throughout this payment; transferring
later to the long-rich intensity incurs only the already
established [joint spectral error](polylog-friable-energy-singleton-long-rich-transfer.md).
There is no need or permission to replace the positive \(X\)
here by a signed truncation before taking absolute values.

For \(\lambda=.748\), the medium actual lower bound is a
constant times \(P^{.85}\) in the stated parameter choice.
The largest rate from the rare \(q\)-entries in (5) after
the random-order hazard is at most
\(L^{1.25}P^{.75-.85-\lambda/4}
 \le L^{.8769}\).
The other rare entries are \(O(L^{.8445})\) or smaller,
and the low-anchor entries also lie strictly below exponent
one. In the thick case \(m\ge2\) and \(Q_0\ge(m-1)/2\).
For the rare \(q\)-entries use
\(m^{-1/4}D_{\rm eff}^{5/4}\le m^{1/4}D_{\rm lit}^{3/4}\).
The resulting \(O(L^{.8445})\) estimate is integrable in the
same hazard, as are the low entries (use
\(D_{\rm eff}\le (mD_{\rm lit})^{1/2}\) if the factor of \(m\) cancels
with \(Q_0\)). In all these rates use
\(\mathbf E m^b\le[(1-t)N_P]^b\) for the actual band count
\(N_P\) and \(0<b\le1\), only **after** dividing by the same
\(M\). There is no ratio of expectations. If \(m=0\) the bank
is empty; if \(m=1\) there is no such distinct-\(q\) menu and
the old count for a single missing prime is unchanged.
Thus the signed subregions in (5) are genuine summable pieces,
not just necessary geometric conditions.

## 4. Distinct pulled-back centres are not covered

For two actual rotations \(u_i/v_i\) using denominators that
are products of a bounded number of band primes, let \(a_i/e_i\)
be their actual reduced witnesses at the same \(\theta\). Their
pulled-back difference has integer numerator
\[
 \Delta_{ij}=v_i v_j(a_i e_j-a_j e_i)
                     -(u_iv_j-u_jv_i)e_ie_j .
\]
The physical radii give
\(|\Delta_{ij}|\ll v_i v_j BQ/H\).
A common prime factor of \(e_i,e_j\) larger than this bound
would divide \(\Delta_{ij}\), so for distinct pulled-back
centres these large prime supports are pairwise disjoint.
This is a statement about the **rational denominator labels**.
It does not put those primes on any one actual physical gap,
Fourier alias, or old smooth root. Arbitrary angular masks do
not have a Ramanujan sum over their individual numerators.
Neither this disjointness nor (5) bounds the general
different-centre signed receiver or proves that the original
remaining amplitude domain has any of these rational witnesses.
