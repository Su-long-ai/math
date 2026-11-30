# A growing family of thin marks from the same virtual score invariant

**Unconditional class-fibre lemma and an extracted actual incidence
pattern; not an upper on the whole residual.** Use the rational invariant
\(J(h)\) of the [shared virtual chord](shared-virtual-chord-moduli.md),
at one genuine nonzero normalized level \(d\). All roots, parameters and
coefficients have polynomial height in \(M\), \(M^\sigma\le n\le M\).
We construct paired shifts of the special type
\[
             (J(h)-J(a))(J(h)-J(b)).
\]
The values to be subtracted are images of actual or supplied *regular
rational anchors*. No claim is made for every arbitrary prescribed
single shift. The new marks propagate as **equal values** on both private
\(D,L\) moduli, with a deliberate zero on the edge to their own anchor.

## 1. A rational-function lemma (independent of the cubic application)

Let \(R=P/Q\in\mathbb Q(X)\) be nonconstant of bounded degree and
polynomial-height integer coefficients, with common polynomial factors
cancelled. Let \(a_1,\ldots,a_m\) be distinct polynomial-height *integer*
anchors with \(Q(a_i)\ne0,\ R'(a_i)\ne0\) and distinct \(R(a_i)\).
An optional nonzero rational background \(B(X)\) of fixed bounded degree
and polynomial height must have neither zero nor pole at any anchor.
For every subset \(I\) containing at least two indices, every choice
\(B_0=1\) or \(B\), and every prescribed rational squareclass, there are
at most \(M^{o(1)}\) integers \(|h|\le M^{C_0}\) attaining that class for
the nonzero finite value
\[
                    B_0(h)\prod_{i\in I}(R(h)-R(a_i)).                 \tag{1}
\]
All its zeros and poles are excluded, in particular \(h=a_i\) for
\(i\in I\). The bound is uniform over the subsets and anchors if
\(m=(\log M)^{o(1)}\) and the underlying fixed height/degree bounds hold.
A finite list of optional background rational functions has the same
conclusion for each function in the list. The case \(I=\varnothing\)
is a separate assertion about \(B_0\), not part of this lemma.

Here are the height and divisor details. Write
\[
 K_i(X)=P(X)Q(a_i)-P(a_i)Q(X)=(X-a_i)C_i(X).
\]
Then \(C_i(a_i)\ne0\) by simplicity, and \(K_j(a_i)\ne0\) for \(j\ne i\).
After clearing the background denominator, form an exceptional integer
for the \(i\)-th anchor out of \(C_i(a_i)\), all \(K_j(a_i)\) for
\(j\ne i\), all \(Q(a_j)\), and the two nonzero background numerator
and denominator values at \(a_i\). This can use the *whole* menu
irrespective of \(I\). Each factor has polynomial height and there are
\(O(m)\) factors. Outside its support, if a prime divides \(h-a_i\)
the valuation of (1) is **exactly** its valuation on \(h-a_i\), by
reducing the other factors at \(a_i\). The signed squarefree
representative \(e\) of any realized class in (1) has height
\(M^{O(m)}\); a nonrealized class costs zero. The signed squarefree part of \(h-a_i\) divides
the product of the exceptional integer and \(|e|\), but its **own**
absolute size is at most \(|h-a_i|\le M^{C_H}\), for fixed \(C_H\).

Here is the bounded-divisor estimate used twice below. For any
\(1\le |N_*|\le M^{O(r)},\quad 1\le Y\le M^C,\quad 0<\alpha<1\),
\[
 \#\{w>0:w\mid N_*,\,w\le Y\}
 \le Y^\alpha\prod_{\pi\mid N_*}(1-\pi^{-\alpha})^{-1}
 \le M^{C\alpha}\exp\{O_\alpha((1+\log|N_*|)^{1-\alpha})\}.
\]
Indeed order the primes increasingly: the \(j\)-th is at least \(j+1\)
and there are \(O(1+\log |N_*|)\) of them. For
\(r=(\log M)^{o(1)}\), the exponential is \(M^{o(1)}\) for every
fixed \(\alpha>0\); taking \(\alpha\) arbitrarily small gives
\(M^{o(1)}\) for the truncated menu, including signs. Apply this
with \(r=O(m+1)\) and \(C=C_H\), not to unrestricted divisors.

Choose any two \(i,j\in I\); if their signed parts are
\(\mu,\nu\), then
\[
                \mu u^2-\nu v^2=a_j-a_i\ne0 .
\]
Only realized \(\mu,\nu\) need be used, so their absolute sizes are
bounded by the polynomial sizes of the individual \(h-a_i,h-a_j\),
*not* by \(M^{O(m)}\). The [uniform inhomogeneous binary norm count](pair-sum-norm-bands.md)
gives only \(M^{o(1)}\) such \(h\), proving (1). For classes in a
quadratic field applied to these rational values, each prescribed
absolute class has at most two rational lifts, so nothing is lost.
With bounded small integer anchors the conditions can always be met
by taking from a pool of size \(O_R(m+1)\): avoid the finitely many
critical points, zeros/poles of the background, and at most
\(\deg R\) preimages of each previously selected image.

## 2. The actual horizontal anchors and the true crossed axes

We explain the stronger version using *actual* anchors, which cannot be
assumed automatically to have distinct residues at the receiver's axes.
Start with the genuine rich-colour hierarchy at one exact \(p,d\) from
the [paired inverse](paired-both-open-four-exclusive-primes.md) and
[within-colour horizontal pruning](fully-locked-horizontal-polynomial-predictors.md).
If also using the old background \(B={\cal T}=NW\), start with its
[per-label positive splitting refinement](combined-mark-quadratic-class-bound.md).
We can take a deterministic array with at least \(n^{\rho_0}\)
different true colours and \(n^{\rho_0}\) positions in each, for a
fixed \(\rho_0>0\) (decrease it first if needed), with distinct actual
\(H\)'s within each colour and disjoint marked prime supports between
colours. Its already verified pairwise/exact restrictions persist under
subselection. Each selected colour is thus a real bank with maximum
horizontal point mass \(n^{-\rho_0}\), including when sampling it
independently with replacement.

For definiteness take
\[
                    m=\lfloor\exp(\sqrt{\log\log(3M)})\rfloor ,
\]
in the asymptotic range where this exceeds any subsequently needed
fixed constant. Reserve one genuine colour for exactly \(m\) independent
sampled horizontal anchors \(a_i\). In small fixed-power subfamilies
of the other deterministic colours independently sample small fixed-power
numbers of real blocks from each. The exponents are chosen below the
power savings of the bad-event tests in §3. Anchors at a zero or pole
of \(J'\), \(J\), the tested background or the old necessary \(D,L\)
unit masks can be avoided: each relevant nonzero bounded-degree polynomial
has boundedly many roots. Likewise each \(J(a_i)=J(a_j)\) excludes at
most nine possibilities after fixing one anchor. These losses over
\(O(m^2)\) tests are negligible. Here \(J\) is nonconstant of degree
nine: its reduced numerator has degree nine and nonzero value at
\(h=0\), and its denominator is \(27h^3\).
We also remove exact coincidences \(J(u)=J(v)\) between distinct
sampled graph positions whenever required, by the same bound and a
union bound with a sufficiently small sampling exponent.

For any resulting admissible real anchor list, remove receiver colours
using any prime dividing an anchor \(J\)-denominator or a nonzero
difference numerator \(J(a_i)-J(a_j)\). Each such nonzero integer has
polynomial height and \(O_\sigma(1)\) prime factors in the two polynomial
dyadic bands. All together these eliminate at most \(O(m^2)\) receiver
colours because their prime supports were disjoint. At every remaining
colour, each current block has at most **two** anchors with
\(J(h)-J(a_i)=0\) at either of its marked axes: the anchor residues
\(J(a_i)\) are distinct at each axis, and the true \(h\) is a unit at
both. Within each such colour take the most frequent sign pattern
of the \(m\) differences at \(q,s\), using signs in \(\{0,\pm1\}\).
Then among the colours keep a most frequent winning pattern. Each
operation costs at most \(3^{2m}=n^{o(1)}\). At most two anchors have
zeros in that common pattern. Among the others pair distinct unused
anchors with the same vector of two signs, leaving at most four
unpaired. This gives \(\gg m\) independent coordinate indices and
marks \(M_i=(J-J(a))(J-J(b))\) which are all **absolute unit
squares at both actual axes** on every retained receiving block.
No assertion was made that each raw shift had positive sign.
The anchor colour itself is not included among the receivers whose
absolute signs are claimed.

The paired anchor supports are disjoint. Thus any nonempty product of
the new directions contains at least two isolated linear factors in
the sense of (1), with or without \({\cal T}\). The old direction alone
has the [separate class bound](combined-mark-quadratic-class-bound.md).
One can require that the new marks together with this old one on any
fixed \(k_0\) distinct receiver positions satisfy **no nontrivial
multiplicative squareclass relation**, allowing an arbitrary binary
coefficient vector of the growing rank at each position. To avoid
conditioning on the successful sampling, test this already on the
raw independent sample: conditional on the admissible anchors and all
but one receiver, a nontrivial word at that receiver with at least
two anchor shifts has probability \(M^{o(1)}n^{-\rho_0}\) by (1).
Test every nonempty even subset of the original anchor list, not only
the later chosen pairs. The number of coefficient patterns at \(k_0\)
positions is \(2^{O(k_0m)}=M^{o(1)}\); the background-only case uses
its own estimate. Test all positional choices with the small sampling
exponent, then all sign and colour subselections preserve the result.
This argument never conditions a later correlated draw to be uniform.

## 3. The same true edge moduli propagate the entire growing list

For a subset of at most \(k_0\) receivers adjoin **all** \(m\) anchors as
vertices. For each distinct unordered edge of this graph use the actual
common-centre \(D(u,v)\) and second quartic \(L(u,v)\) from the
[shared-modulus sieve](shared-virtual-chord-moduli.md). The original
complete-operator bounds still give a large private squarefree divisor
\(m_e^D,m_e^L\ge n^\tau\) of the respective odd-valuation parts,
with fixed \(\tau>0\) chosen below the bank's saving. In addition to
the old single-vertex unit masks and denominators, exclude all the
nonzero numerators \(J(w)-J(w')\) on **other unordered pairs** in
this graph. Do **not** forbid \(J(u)-J(v)\) on its own edge: both
marks deliberately divide that difference after denominators are units.
The same-edge coprimality of \(D,L\) still follows from their explicit
resultant at a single vertex. Thus moduli for all different edges
and the two moduli on one edge may be taken pairwise coprime in one
such graph, without assuming independence of mixed masks.

For precision on the growing list: after fixing vertices other than
\(u,v\), the other-pair forbidden products separate into a \(u\)-only
product, a \(v\)-only product and a scalar. Their combined logarithmic
height is \(O((m+k_0)^2\log M)\), because there are only that many
bounded-height *primitive tags*, not one per possible subset product.
Assign each prime of the squarefree part of the **actual**
\(D(u,v)\) (respectively \(L(u,v)\)) that belongs to a forbidden mask
to one supporting mask, in any deterministic order. Each of the resulting
three divisors has size at most \(M^{C_D}\), an upper bound for the
*individual target* \(|D|\) and \(|L|\), independently of \(m\).
At a scalar or at each fixed endpoint enumerate its mask divisors
**only up to this bound**. By the bounded-divisor estimate with
\(r=O((m+k_0)^2)\), each menu has at most \(M^{o(1)}\) entries.
Order the endpoint-dependent menus (e.g. by increasing value) and pad
unused indices by 1, so a fixed choice of three indices is a separated
scalar/one-variable/one-variable twist, not a twist depending jointly
on the target edge. Enumerate a potential remaining fresh squarefree
part \(z\le n^\tau\) once. The resulting \(n^\tau M^{o(1)}\)
separated tests cover failure of the large-private-part conclusion.
The twists themselves now have polynomial height; even the full mask
has only \(O((m+k_0)^2\log M)\) bad primes, negligible in the
polynomial two-prime sieve band. We have **not** paid for an
independent choice of mask at each subword. The projected horizontal
energies and target polynomial heights have not changed.
Thus the relative \(D,L\) exception remains power-small for every
marked pair of independent anchor/receiver draws, including two
anchor draws from the same bank. Exact zeros have at most four
choices once a nonzero horizontal argument is given. The number of
tests is polynomial only in the number of *receiver* positions
to the fixed exponent \(k_0\), times \(O((m+k_0)^2)\); the anchor
indices are a single predetermined sampled list. Choose sufficiently
small receiver sampling exponents so the union of these events, the
§2 class failures and all bounded-degree zero cases has probability
less than one. The old record restrictions hold because we sampled
from its deterministic array. No large-modulus selection for every
edge of the full polynomial-size receiver graph is being claimed.

On a receiver–receiver edge \(u,v\), denominators are units,
\(J(u)=J(v)\) modulo both true moduli, and each retained \(J(u)-J(a_i)\)
is a unit since its pair is **different** from \(uv\). Hence all the
new markers propagate as exactly equal nonzero residues, not only
as square ratios. On an edge \(u a_i\) from a receiver to its actual
anchor, the shift \(J(u)-J(a_i)\) instead vanishes modulo both moduli.
Every other anchor shift at that receiver is a unit. Thus the incidence
has a deliberate singled-out zero; applying a unit-only claim at the
anchor to its own shift would be wrong. The middle equality and the
fresh moduli both come from actual horizontal coordinates at the same
\(d\), not a postulated coincidence of arbitrarily drawn moduli.

Finally fix one receiver. If given its anchor-edge moduli and the
actual \(J(a_i)\), CRT can reconstruct \(J(h)\) *as a rational number*
using a fixed sufficiently large number of the coprime edge divisors:
if \(|\operatorname{num}J|\le H_1\), \(\operatorname{den}J\le H_2\),
two candidates with the same residues differ after cross-multiplication
by a multiple of their modulus product of absolute value at most
\(2H_1H_2\). Here \(H_1H_2\le M^{C_J}\) and each modulus is at least
\(n^\tau\), so any fixed number exceeding \(C_J/(\sigma\tau)+1\)
suffices for large \(M\). The recovered rational value gives at most
nine integer horizontal defects. The moduli themselves depend on
*both* endpoints, including the unknown receiver: they are not a
divisor list available from the anchors alone. Thus this recovery
does not save a free factor of \(n\) in the original mean. Nor do we extrapolate the \(M^{o(1)}\) class bound linearly to
\(\log M\): the quadratic-sized masks no longer obey the above budget.

A further quantitative distinction is useful. If only the actual
extracted pattern (not \(M^{o(1)}\) uniform class fibres at this new
rank) is required, one may take \(m=\lfloor(\log M)^\zeta\rfloor\)
for a sufficiently small **fixed** \(\zeta>0\). Let \(n^{-b}\), \(b>0\),
be a common polynomial saving for a single separated edge test or
a single one-vertex class test *before* paying for the divisor menus
and the fresh factor \(z\) (use \(b\le\rho_0\), reducing it if necessary).
Fix \(\alpha<1/4\) so that
\(3\max(1,C_D,C_H)\alpha<\sigma b/8\); take \(0<\zeta<\alpha/8\).
Then \((1+2\zeta)(1-\alpha)<1\); each of the at most three truncated
menus costs \(\le M^{\max(C_D,C_H)\alpha+o(1)}\).
The old two-class norm step uses two such menus, followed by ordinary
polynomial-height fixed-degree norm counting. Take \(\tau<b/8\)
and the receiver exponents small enough for the positional union
bound. Sign profiles and subwords still cost only \(M^{o(1)}\).
The error remains power-small, so the pattern, with its field and CRT
conclusions, persists at this slightly faster rank. This does not
assert subpower individual class fibres for that rank, a growing
arity \(k_0\), or the missing generic upper bound.
