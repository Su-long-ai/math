# Common finite-factor flatness and exact rectangles in real bright charts

**Status.** A structural result under the critical near-sixth true
low-fold model. It retains actual score labels and a fixed root mask
across a bank. It produces many shared differences of actual bright
angles, and decomposes a large part of a genuine bright chart into
one-coordinate sections. It does not remove the zero score-lag in
the angular estimate or prove the unrestricted eighth-moment bound.

## 1. A small auxiliary prime does not require narrowing the real top window

Let \(M=n^{2+o(1)}\), \(S=f(X)\), \(|X|=n\), and work on the usual
positive monotone shell with \(|jS-jS|\le L n^2\) for every fixed \(j\).
Here \(L=n^{o(1)}\) can be enlarged finitely often. Let \(R\asymp n\)
be a typical genuine native prime or fixed prime power, \(H\asymp n\)
an integer, and choose a **fixed** physical \(\Lambda=H\Omega\asymp M^3\)
large enough that the fixed-fold heights at issue are \(<\Lambda/4\).
The real top label is \(u(y)=\lfloor y/\Omega\rfloor\bmod H\).
One may change dyadic endpoints by fixed constants.

Fix \(0<\beta<1\), write \(Q\asymp n^\beta\), and choose a typical
independent auxiliary prime \(E\asymp n/Q\), before ranging over
actual primes \(q\in[Q,2Q]\) coprime to \(RE\). The finite coordinate
is the true residue modulo \(Eq\), or equivalently its two CRT
coordinates. Crucially, \(Eq H\asymp n^2\) while
\(\Omega/M^2\asymp n\): no statement about short physical windows
below the usual normalized raw threshold \(n\) is needed.

Use a signed fixed-fold enlargement \(Y\supset 2S\cup S\) of size at
most \(Ln^2\), and the prechosen short difference host
\[
 Z=(Y-Y)\cap[-C\Omega,C\Omega].
\]
The [true short mixed-window estimates](original-exact-mixed-combs-and-true-high-digit-supply.md)
give \(|Z|\ge n/L\), \(|Z+Z|\le Ln\); the same upper form at dyadic
width \(\Omega U\) is \(LnU\). Choose \(R,E\) typical for the required
finite/slowly growing dyads by the physical projection theorem,
with \(|Z_{\!U}\bmod E|\ge E/L\) and
\(|Z_{\!U}\bmod R|\ge R/L\) for \(U\ge1\), and the corresponding
upper fibre counts \(LnU/E\), \(LnU/R\). A large single fibre
would violate the fixed-fold size by translating it by a set of
distinct residue representatives. For sums over dyads it
suffices alternatively to establish typicality on finitely many
power-separated width scales and enlarge \(L\) by a slowly
vanishing power; monotonicity fills the intermediate widths.

For almost all \(q\) at subpower precision, the short host has
\[
 |Z\bmod Eq|\ge n/L,\qquad \max_d\#(Z\cap(d+Eq\mathbb Z))\le L.       \tag{1}
\]
Indeed first sum over actual pairs \(z\ne z'\) of \(Z\) with
\(E\mid z-z'\); there are at most \(Ln^2/E\) of them. For each
nonzero integer difference only \(n^{o(1)}\) of the actual bank
primes can also divide it. Averaging over \(q\) gives total
collision count \(Ln\) for the typical \(q\), including its exact
diagonal. Cauchy gives the projection lower, and adding a fibre to
distinct representatives in \(Z+Z\) gives the cap. This is the
extra step needed for the independent small prime; a raw
short-window estimate at normalized width \(Q<n\) is not used.

For the literal digit set
\[
 W_q=\{(y\bmod R,y\bmod E,y\bmod q,u(y)):y\in Y\}
 \subset\mathbb Z/R\times\mathbb Z/E\times\mathbb Z/q\times\mathbb Z/H
\]
all fixed folds have \(Ln^2\) elements, since the true integer floor
introduces only bounded carries. The projection onto the last
three coordinates has at least \(n^2/L\) elements, already on
\(2S\): differences of two true scores in one physical top and
\(Eq\)-cell lie in the kernel in (1), and there are only boundedly
many real wraps. Let the three coordinate groups be \(G_i\).
A largest projection fibre on the two other coordinates supplies
\(|G_i|/L\) distinct \(i\)-labels in \(W_q-W_q\), with the other
two coordinates zero. At most \(L\) translates of these labels
cover \(G_i\) (e.g. the random translates covering argument,
including its logarithmic loss). Select a full-domain section
\(\Phi_i(a)=(\phi_i(a),a e_i)\) there. Its values lie in at most
\(L\) translates of \(W_q-W_q\). All its additive defects have zero
in the last three coordinates and lie in bounded folds with
\(L\) translates. Such a kernel has at most \(L\) values: add
distinct representatives of the \(n^2/L\) projections of \(W_q\)
inside a larger fixed fold. The same argument bounds the residual
\(c_q(y)\) in
\[
 y\bmod R=\sum_i\phi_i(\text{actual }i\text{-label of }y)+c_q(y)
                                                                    \tag{2}
\]
to a palette of \(L\) values on **all** the original roots.

### One actual mask for a bank of \(q\)'s

For \(\alpha\bmod R\), put
\(\psi_{i,\alpha}(a)=e_R(\alpha\phi_i(a))\) and
\(K_{i,\alpha}(a)=\mathbb E_v\psi_{i,\alpha}(a+v)
\overline{\psi_{i,\alpha}(v)}\). Its Fourier coefficients are
\(|\widehat\psi_{i,\alpha}|^2\) and sum to one. Also \(K_{i,\alpha}(a)\)
is \(\psi_{i,\alpha}(a)\) times an average of phases from the
additive-defect palette. Consequently the sum
\[
 \sum_{x\in X}e_R(\alpha f(x))
              \overline{\prod_i K_{i,\alpha}
                          (\text{actual }i\text{-label of }f(x))}
\]
is the Fourier transform in \(\alpha\) of a **positive** measure of
total \(n\), supported on \(L\) defect-plus-carry values. This uses
(2) even though \(c_q(y)\) varies. No \(q\)-adaptive modal root
subset is chosen here. Parseval and the trivial supremum give
at least \(R/L\) different \(\alpha\)'s with magnitude \(n/L\).
Expanding the three \(\ell^1=1\) spectra selects one genuine
finite-plus-floor mode per such \(\alpha\).

The floor-to-real change is made by dividing the *same*
\(\{f(x)/\Omega\}\) into \(L\) predetermined short intervals,
independently of \(q\) and \(\alpha\). For centered top modes
\(|\tau|\le H/2\), the missing phase
\(e(-(\tau/H)\{f(x)/\Omega\})\) is approximated in each bin by the
phase at its center, with total error at most a sufficiently
small multiple of \(n/L\). At least one bin then gives an actual
large sum after the change, losing only \(L\). Pigeonhole over
the entire \((q,\alpha)\) bank and discard underpopulated \(q\)'s.
There is a **single nonnegative indicator** \(v_x\) on the original
roots, a set of \(Q/L\) different \(q\)'s, and at least \(R/L\)
distinct \(\alpha\)'s per such \(q\), with actual angles
\[
 d_{q,\alpha}=\alpha/R+b_{q,\alpha}/q
            +\gamma_{q,\alpha}/E+\tau_{q,\alpha}/\Lambda,
 \qquad |F_v(d_{q,\alpha})|\ge n/L,\quad |\tau_{q,\alpha}|\le H/2.  \tag{3}
\]
All frequencies and labels refer to this same physical \(X\).
This scalar construction does not need to identify or match the
raw coordinate blocks of adjacent prime powers.

## 2. Cross-prime Jensen, near extremal fibre overlaps, and shared differences

Let \(\nu(s)=a_s/n^2\) be the genuine positive pair-score measure,
\(a_s=\#\{(x,y):f(x)+f(y)=s\}\). The mask in (3) enters as the single
factor \(z_s=\operatorname{coeff}_s(F_v^2)/a_s\), \(|z_s|\le1\),
the same for the entire bank. For each fixed \((q,b)\), the set
\(A_{q,b}\) of selected \(\alpha\)'s has size at most
\[
                  LK,\qquad K=REH/n^2\asymp E.
\]
In fact summing \(|F_v|^4\) over native \(\alpha\), common
\(\gamma\bmod E\) and \(|\tau|\le H\), at the *fixed* shift \(b/q\),
costs at most \(Ln^2 R E H\). Expand the positive triangular
Fejér upper majorant: the resulting actual pair scores coincide
modulo \(R\) (ignoring the stronger \(RE\) condition only increases
the absolute bound), and their physical top bins have a short
fibre cap \(L\); the decay on wider bins is summable. Equivalently
apply the joint Fejér estimate in
[the bright-graph lemma](original-joint-bright-frequency-graph.md)
with \(Q_{\rm there}=RE\), using the native \(R\) projection for
the cap. A fixed real or rational translation introduces only
unit phases; it does not change the estimate.

Apply ordinary fourth Jensen from that lemma to the union of
(3), projecting to **only** the common \(\alpha\bmod R\). Its
positive fourth lower (align all individual averages using
unit scalars) gives at least \(Q^4 R^3/L\) genuine \(\alpha\)-cycles
whose complementary physical frequency has \(|\widehat\nu|\ge1/L\).
The lower before deletion is by
\(E_2(\text{projected multiplicities})\ge(\#\text{choices})^4/R\).
Cycles repeating a \(q\) cost at most \(O(Q^3 R^3)\); cycles having
a selected \(b=0\) cost \(O(LQ^4 K R^2)\); both are smaller by a
fixed power. Thus the phases under consideration are
\[
 r+t/\Lambda,\qquad
 r=g/E+\sum_{i=1}^4\pm b_i/q_i,\quad g\bmod E,\quad
 b_i\ne0,\quad q_i\text{ distinct},\quad |t|\ll H.
\]
The complete sum of \(|\widehat\nu(r+t/\Lambda)|^2\) over these
rational labels and true \(t\) is \(\ll L(Q^7+Q^4)\).
Indeed its exact zero score-difference term is
\(\ll L E Q^8 H/n^2\ll LQ^7\). At a nonzero true difference \(d\),
the sum in \(g\) gives \(E1_{E\mid d}\), and the restricted distinct
prime sum has absolute bound
\[
 \left(\sum_{q\sim Q}|q1_{q\mid d}-1|\right)^4\le L Q^4
\]
by the ordinary integer divisor bound. Fejér in \(t\) restricts to
short *physical* \(d\) with summable tails:
\(|\widehat G(d)|\le Ln^2\) for \(G=|F|^4\), and on
\(|d|\le\Omega U\) the \(E\)-divisible lag count is at most
\(L nU/E\). After normalizing by \(n^4\), summing the tails yields
the \(LQ^4\) term. The complete upper is not an absolute-value
bound obtained by deleting the Fourier zero coefficient.

Thus at most \(LQ^7\) ordered finite fibre quadruples
\((q_i,b_i)_{i=1}^4\) can carry any retained high phase:
the actual rational \(r\) uniquely determines the primes and
their nonzero signed residues, up to a bounded choice of ordering.
Each such quadruple has at most \(LK^3\) surviving \(\alpha\)-cycles
(the fourth \(\alpha\) is determined by the first three).
Since \(Q^4R^3\asymp Q^7K^3\), dropping those whose *unrestricted*
mixed additive energy is \(<K^3/L'\) for a sufficiently enlarged
subpower \(L'\) leaves at least \(Q^7/L'\) rich quadruples.
The equality of powers is why the zero term in the previous
paragraph cannot be ignored.

Now fix any pair of rich fibres, then fix \((q_3,b_3)\) and \(q_4\).
The sum of mixed energies over \(b_4\) is \(\ll LK^3\):
the fixed \(q_4\) selection has at most one entry per \(\alpha\).
Therefore there are at most \(L'\) rich choices for \(b_4\).
A given pair has at most \(L'Q^3\) rich extensions, so there are
at least \(Q^4/L'\) rich pairs. For any pair among one rich
quadruple, Cauchy after regrouping the two signed pair factors
gives ordinary mixed energy \(\ge K^3/L'\).
Let
\[
 J(h)=\sum_{q,b}r_{A_{q,b}-A_{q,b}}(h),\quad h\bmod R.
\]
We obtain \(\sum_h J(h)^2\ge Q^4K^3/L'\); also
\(\sum_h J(h)\ll L'QRK\) and \(J(h)\le O(QR)\). Trimming below
a sufficiently small subpower fraction of \(QR\) shows at
least \(K/L'\) **nonzero** \(h\)'s with \(\ge Q/L'\) different
\(q\)'s carrying \(\ge R/L'\) selected pairs
\(\alpha,\alpha+h\) of the *same* \(b\) in that \(q\).
Nonzero \(h\)'s survive because \(K\asymp n^{1-\beta}\) is a fixed power.

In every \(q\), not just on these rich \(h\)'s, the differences
of any two selected modes having the same \(b\) retain the actual
native-common-real label
\[
                    (h,\Delta\gamma,\Delta\tau)
                      \in \mathbb Z/R\times\mathbb Z/E\times\mathbb Z.
\]
They all lie in **one** \(L'E\)-element set, independent of \(q\),
with at most \(L'\) elements per fixed \(\Delta\gamma\). To see this,
evaluate the true polynomial
\(F_v(\theta)^2 F_v(\theta+d)^2\) at the first of the two bright
angles, where \(d\) is their difference. By its true support in \(4S\)
and Cauchy, the genuine overlap
\(H_v(d)=\int |F_v(\theta)|^4|F_v(\theta+d)|^4\)
is at least \(n^6/L'\). On the *complete*
\((h,\Delta\gamma,\Delta\tau)\) bank, the sum of these nonnegative
overlaps is \(\ll L'REH n^4\): expand the real autocorrelation of
\(G_v=|F_v|^4\), with coefficient \(|\widehat G_v(d)|^2\le L'n^4\),
and use the same true \(R\)-divisible short-fibre cap. Fixing
\(\Delta\gamma\) removes factor \(E\). This gives the common small
menu, in physical frequencies rather than proxy reads.

## 3. Exact separation of genuine row and column angle lists

For each good fixed \((q,E)\), a fixed pair \((b,\gamma)\) carries
at most \(L\) true bright points of (3): use only the \(R\)-by-real
top bank in the fourth estimate. Keeping one point per pair gives
a dense graph on the literal rectangular grid
\(\mathbb Z/q\times\mathbb Z/E\), of density \(\ge1/L\).

For literal pair-score \(s\) let \(U_s(b,\gamma)\) be
\(\lambda_{b,\gamma}e(d_{b,\gamma}s)\) on this graph, zero outside,
where unit scalars align the actual masked pair averages as before.
With normalized box sums,
\[
 \mathbb E_{s\sim\nu}\operatorname{Box}(U_s)
 \ \ge\ \mathbb E_{s\sim\nu}\operatorname{Box}(z_s U_s)
 \ \ge\ |\mathbb E_{s,b,\gamma} z_s U_s(b,\gamma)|^4
 \ \ge\ 1/L .
\]
The first inequality holds pointwise because the box expression is
nonnegative and the multiplier contributes \(|z_s|^4\le1\);
the second is box Cauchy and Jensen. Expand the **unmasked** left.
Each rectangle cancels both \(b/q\) and \(\gamma/E\); the remainder
is a real frequency \(h/R+t/\Lambda\) of the same actual pair
measure \(\nu\). The fixed true \(R\)-by-real top joint Fejér estimate
has squared mass \(\le L\) on this bank, so only \(L\) common
\((h,t)\) can support \(|\widehat\nu|\ge1/L\). Therefore at
least \((qE)^2/L\) *actual* rectangles land in this menu.
Choose one opposite anchor \((b_0,\gamma_0)\) and one modal
remainder \(\kappa=h/R+t/\Lambda\). At least \(qE/L\) of the
actual bright points now satisfy the exact identity modulo one
\[
 d_{b,\gamma}
   =d_{b,\gamma_0}+d_{b_0,\gamma}-d_{b_0,\gamma_0}+\kappa.        \tag{4}
\]
All three reference angles really occur in the same selected
chart. In particular this is not a claim of global smoothness
of either the native index or the real center.

The same works for any **fixed** number of pairwise coprime
finite factors whose product is comparable to \(n\), given the
analogous typical short projection and bright graph.
Separate one coordinate against the tuple of the others using
the same two-way box; remove remaining tuples with fewer than
a subpower fraction of the full first-coordinate neighbors.
The first anchor slice consists of actually selected bright
angles for all surviving tuples. Apply induction to this slice
and retain its guaranteed first-coordinate neighbors. This
writes a subpower fraction of the true graph exactly as a
translate of a sum of one-coordinate lists. The lists can be
taken as differences of genuine anchored angles with every
other finite coordinate fixed.

Nothing here permits the number of factors to grow as
\(\log n/\log\log n\): the box anchors incur repeated density
losses even at fixed positive individual amplitudes, and a
bank of products of many small primes is not automatically a
full-density modulus dyad for the projection argument.
In particular neither the fixed-factor separation nor the
nonzero \(h\) menu currently supplies a small early secant
parameter menu or pays the full zero-lag cost.
