# The rational-subspace profile in three coordinates at every fixed prime power

**PROVED.** For a nonempty set
\(A\subset[-P^C,P^C]^3\cap\mathbb Z^3\), \(C>0\) fixed, write
\[
               B_A(m)=\min_{V\le\mathbb Q^3}m^{\dim V}|A/V|,
\]
where the quotient counts cosets hit. For any fixed positive integer
\(h\) and fixed \(\epsilon>0\) there is \(\kappa>0\) such that
if \(|A+A|\le P^\kappa |A|\), then for all but \(o(P/\log P)\)
primes \(p\in[P,2P]\),
\[
                 P^{-\epsilon} B_A(p^h)
                 \ \le\ |A\bmod p^h|\ \le\ B_A(p^h).                \tag{1}
\]
The exceptional count is uniform over \(A\). With subpower doubling
and subpower losses, the same profile holds for almost every
comparable integer in place of \(p\), as explained at the end.
No fixed power saving in the exceptional count is asserted.
The [single-prime proof](original-vector-projection-profile.md)
works in every fixed dimension, but does not directly apply to
prime powers. At higher precision, a moving plane of residue
directions is a new case beyond
[the two-dimensional profile](original-planar-prime-powers.md).
For that case use the proved [dilation graph test](original-dilation-graphs.md)
and its [two-scalar proof](original-dilation-two-scalars.md).

## 1. Balanced reduction and prime bins

The upper bound holds for every modulus by the lattice rank.
The reduction follows the [fixed-loss selection in the planar case](original-planar-prime-powers-lift.md#5-a-uniform-fixed-loss-version-for-primes).
Here are the details for (1). In a contradiction sequence at
\(\kappa=1/i\), for each \(i\) there is an exceptional fraction
bounded below by some \(c_i>0\) at arbitrarily large \(P\).
Choose \(P=P_i\) sufficiently large that **any** set of at least
\(c_i e^{-i}P/\log P\) primes in the dyad has \(P^{2-1/i}\) or
more increasing arithmetic progressions at each prescribed length
between 3 and \(i\). This is possible by the
[relative Szemerédi input here](original-planar-prime-powers.md#2-maximum-exponents-and-a-progression-supply)
for each fixed \(i\). Also take \(c_i e^{-i}\ge P^{-1/i}\).
Along subsequences write \(L=P^{o(1)}, |A|=P^{b+o(1)}\);
fixed signed folds cost \(L\) by Plünnecke–Ruzsa. As in the
planar proof, adding a largest fibre to image representatives
controls every fixed fold's image, and adding representatives
to the kernel controls each kernel.

We may reduce to
\[
        b\le3h,\qquad
        w(V):=\log_P(|A|/|A/V|)\le h\dim V+o(1)
                \quad(V\ \text{proper}),                            \tag{2}
\]
uniformly. Indeed if some nonzero proper subspace has
\(w(V)\ge h\dim V\), take one maximizing \(w(V)-h\dim V\)
among proper subspaces, including zero. The
[rich-subspace argument, §§2–3](original-vector-projection-profile.md#3-splitting-off-a-rich-proper-subspace)
applies verbatim with \(p^h\) in place of \(p\):
\((A-A)\cap V\) in injective coordinates has full profile
\(P^{h\dim V+o(1)}\) by maximality, and quotient by \(V\)
is realized by a polynomial-height integral matrix by minors.
The product of the two lower-dimensional profiles dominates
\(B_A(p^h)\) up to subpower, by taking preimages in the quotient.
The two alphabets have subpower doubling at every fixed fold
by the kernel and image bounds. To use their scalar or planar
laws on a **shrinking** exceptional fraction, impose at selection
of \(P_i\) that the lower-dimensional fixed-loss laws with loss
\(\epsilon/4\) have fewer than \(c_i P_i/(4\log P_i)\)
exceptions each. This is uniform in the alphabets: the height
exponents are bounded in terms of \(C\), and their doubling
exponents are \(O(1/i)\), below the fixed tolerances for large
\(i\). The scalar version follows also from the planar one by
embedding in a coordinate axis. Summing the two actual alphabets
using quotient representatives gives the contradiction.
If \(b>3h\) and the proper bounds hold, take the largest fibre
of an injective integral linear form modulo a suitable prime of
size \(P^{b-3h}\), exactly as in
[the physical thinning argument](original-vector-projection-profile.md#5-thinning-the-host-not-just-its-sample).
This has size \(P^{3h+o(1)}\), subpower doubling and inherited
proper bounds. Its target exponent is still \(3h\) and all the
bad primes are still bad at e.g. half the original loss.

Bin the exponents \(\log_P|A\bmod p^j|\), for a fixed finite
range \(1\le j\le J_0\) ending beyond \(C+2h+3\), to mesh \(1/i\).
A largest joint bin on the bad list loses only a factor \(i^{O(1)}\).
Pass to limits \(H_j\) there and put \(H_0=0,\ c_j=H_j-H_{j-1}\).
Thus \(0\le c_j\le3\), eventually \(H_j=b\).
For any positive relative fraction of this bin, the progression
supply still holds. For each fixed length, almost every starting
prime of that subset has \(P^{1-o(1)}\) positive steps with
all nodes in the subset: apply the progression supply inside
any positive fraction with fewer than \(P^{1-\eta}\) such steps
for fixed \(\eta>0\), a contradiction by counting progressions.
We may take the lengths sufficiently slowly increasing by a
diagonal choice.

## 2. First directions and choice of rank

At a starting prime put
\[
 D_t=t(A-A),\quad K_j(t)=\{z:p^j z\in D_t\},\quad C_j(t)=K_j(t)\bmod p .
\]
The [kernel estimates and polynomial encoding, §§2–3](original-planar-prime-powers.md#3-a-large-leading-alphabet-for-every-step)
apply in three coordinates. Explicitly, for every fixed \(t\),
\[
 |K_j(t)|=P^{b-H_j+o(1)},\qquad
 |C_j(t)|=P^{c_{j+1}+o(1)},\qquad
 \max_{\bar z}\#\{z\in K_j(t):z\bmod p=\bar z\}\le P^{b-H_{j+1}+o(1)}.
                                                                    \tag{3}
\]
For \(P^{1-o(1)}\) steps \(w\) in the bin, encoding degree
\(<D\) polynomials at \(D+R\) positive nodes, \(R>C+3\)
fixed sufficiently large, gives \(P^{b-H_j-o(1)}\) distinct
\(z\in K_j(1)\) such that \(jw\bar z\in C_{j-1}(1)\).
Only the \(H_j\) bound at the nodes is used. The prefix-tree
loss \(RH_j/D\) is taken to zero on a sufficiently slow diagonal.

Whenever \(c_j<3,\ c_{j+1}>0\), the rich rays through zero
with at least \(P^{1-\eta}\) points in \(C_{j-1}(1)\) span
a space of dimension at most two, for \(3\eta<3-c_j\).
Otherwise three independent rays add to too many points in
\(C_{j-1}(3)\). The non-rich rays account for at most
\(O(P^{1-\eta+c_{j+1}+o(1)})\) step/residue incidences, while
(3) gives \(P^{1+c_{j+1}-o(1)}\) with nonzero residues.
Thus \(c_j\ge1,\ c_{j+1}\le2\) (take \(\eta\) arbitrarily
small). A zero cannot be followed by a positive letter. Since
\(H_h<b\le3h\) in the bad bin, deficiency propagates up to \(h\),
and we have
\[
      c_h<3,\quad \delta=b-H_h>0,\quad \gamma=c_{h+1}>0 .
\]
At \(j=h\) use also the **actual** vectors: the contribution of
the non-rich rays is at most \(P^{1-\eta+\delta+o(1)}\) by (3).
Hence \(P^{\delta-o(1)}\) vectors of \(K_h(1)\) reduce into
a subspace of dimension at most two.

Restrict to a positive fraction of the bin and fix a rank
\(k=1\) or 2 as follows. Require \(P^{\delta-o(1)}\) vectors
of \(K_h(2)\) reducing into a \(k\)-space, and require that
in \(K_h(1)\) no affine \((k-1)\)-space modulo \(p\) contains
more than \(P^{\delta-\xi}\) points for some fixed \(\xi>0\).
Indeed if, for some fixed \(\xi>0\), at least half the bin
along a subsequence has this affine line cap, take \(k=2\)
on that part. Otherwise take \(\xi\) slowly to zero, subtract
one representative on the large affine lines and take \(k=1\).
The point cap follows from \(\gamma>0\) in (3). The plane
supply above held on all but a vanishing fraction.

## 3. Lifting a plane one digit at a time

Suppose at precision \(r\ge1\) that almost all primes of this
part of the bin admit free rank-\(k\) summands \(L_p\) modulo
\(p^r\) containing the reductions of \(P^{\delta-o(1)}\)
actual points of \(K_h(2)\). Then every \(K_h(t)\) meets only
\(L\) cosets of \(L_p\) by adding this rich portion to coset
representatives. If a positive fraction fails at precision \(r+1\)
by a fixed power, use progressions entirely among these failures
which are good at \(r\).

Use the [extended stencil](original-planar-prime-powers-lift.md#2-extended-stencils-at-no-exponent-cost)
at one such starting prime and \(P^{1-o(1)}\) steps.
Take \(J>3D+3C+R+10\) extra-length cutoff. At each step the
construction gives polynomials with coefficients in \(\mathbb Z^3\)
\[
 V(Z)=(p+wZ)^h Q(Z),\qquad V_i\in A-A,\qquad
 Q(s)\bmod(p+ws)^r\in L_{p+ws}\quad(0\le s\le J),                    \tag{4}
\]
with \(P^{\delta-o(1)}\) distinct leading \(z=Q(0)\in K_h(1)\).
Indeed first encode at \(D+R\) positive nodes. All extra
quotient values of differences already lie in the corresponding
fixed-fold kernels by polynomial division. Pigeonhole their
cosets at every positive node, select the branching prefix,
divide out its power of \(Z\), and pigeonhole and subtract again
at zero. Every order and constant here is fixed before the
diagonal in \(D\). For any \(k+1\) members of this step, every
\((k+1)\)-rowed minor of their \(Q\)-columns is divisible by
\((p+wZ)^r\) as a polynomial. The minors have degree \(<3D\)
and coefficient heights \(O_{D,h}(P^{3C})\) before the shear;
the lcm argument with \(J\) nodes gives precisely the stated
divisibility.

Use a single invertible integral coordinate shear and permutation
at \(p\) making the summand horizontal. This preserves the
divisibility on minors, by multilinearity. Write
\[
 z=(x,p^r d_z),\quad x\in\mathbb Z^k,\qquad
 \tau_z=V_1/p^{h-1}=hw z+pQ_1\in K_{h-1}(1).
\]
For one transverse coordinate \(y\) set \(b_z=\tau_{z,y}/p\bmod p^r\),
and use \(d_z\) for the corresponding component. At each step
there is a row \(C(w)\) with
\[
                 b_z=C(w)x+(r+h)p^{r-1}w d_z \pmod{p^r}.            \tag{5}
\]
Indeed use the minors with the \(k\) horizontal rows and this
one transverse row. Their linear coefficient is \(rw/p\) times
the constant modulo \(p^r\); derivatives of horizontal rows
are killed by the transverse constant \(p^r d_z\).
Adding the \(hw z\) contribution gives vanishing of all minors
on replacing the last row by
\(b_z-(r+h)p^{r-1}w d_z\). There are \(k\) independent horizontal
columns modulo \(p\) by the cap in §2, so solve by that unit minor.

All observed points \((hw\bar x,b_z)\) belong to the single set
\[
 \mathcal T=\{(\bar u,v_y/p\bmod p^r):(u,v)\in K_{h-1}(1),\
                                             v\in p\mathbb Z^{3-k}\}.
\]
In any fixed signed fold, points with equal first argument
have physical differences in \(pK_h(t)\) at enlarged fixed order.
The coset bound at \(r\) gives subpower vertical fibres as
required, using **all** transverse coordinates in the divisibility
condition.

Here is how to choose the same basis for many rows. Each step
contains \(P^{(k+1)\delta-o(1)}\) ordered choices of a basis
of \(k\) leading vectors independent modulo \(p\), and one
further vector, by the affine cap. Sum over steps and pigeonhole
the basis, of which there are at most \(P^{k\delta+o(1)}\).
There are \(P^{\delta-o(1)}\) extra vectors each sharing
\(P^{1-o(1)}\) steps with this basis, by discarding a lower
degree class. Let \(X_*\) be the matrix of its horizontal
columns. On these extra vectors each nonzero linear functional
of \(\bar X_*^{-1}\bar x\) takes a fixed power of \(p\) values
by the same affine cap.

Change horizontal coordinates by \((h\bar X_*)^{-1}\).
Use (5) for the basis as functions \(F_i(w)\) on the common
steps (choose one polynomial per leading vector per step).
For each extra row the coefficients are \(X_*^{-1}x\bmod p^r\);
the extra term in (2) of the [dilation graph test](original-dilation-graphs.md)
is exactly
\[
 (r+h)p^{r-1}w
        \left(d_z-\sum_i(\bar X_*^{-1}\bar x)_i\,d_{z_i}\right).
\]
It must vanish. All transverse coordinates can be handled on
the same rows, and \(r+h\) is a unit for large \(p\).
Thus these \(P^{\delta-o(1)}\) actual points lie modulo \(p^{r+1}\)
on a single lifted summand, contradicting failure. This proves
the induction; the successful anchor was found inside a hypothetical
positive fraction of failures.

## 4. Integer plane and all lower digits

At fixed \(r>3C+6\) the actual minors on the rich portion of
\(K_h(2)\) vanish by height in the original coordinates. Its
reduced vectors span the full \(k\)-space: indeed the mod-\(p\)
coset bound on \(K_h(1)\) and the affine cap force that rank
(if necessary first compare the span of the rich portion with
\(K_h(1)\) by adding representatives). Thus there is a genuine
rational \(k\)-plane with \(P^{\delta-o(1)}\) such points and
every fixed \(K_h(t)\) meets only subpower many actual cosets.
Repeat (4) with these actual directions at all nodes, just as
in [the rational-line step](original-planar-prime-powers-lift.md#4-reach-an-actual-rational-line-and-charge-all-lower-digits).
Now all the indicated minors vanish identically by their degrees.
Use unimodular coordinates making the rational plane horizontal
(its primitive lattice is a direct summand), so \(z=(x,0)\).

Induct on \(j=1,\ldots,h\) to show that all selected
\(Q_j\) have zero transverse part and that for every fixed
\(t\) the points
\[
    (\bar u,v),\qquad (u,v)\in K_{h-j}(t),\quad v\in p^j\mathbb Z^{3-k},
                                                                    \tag{6}
\]
have subpower many actual transverse values. The latter conclusion
at \(j=0\) is the actual coset bound. The previous step gives
subpower vertical fibres in every fixed fold of (6), since a
difference with equal first argument lies in \(pK_{h-j+1}(t')\)
and division by \(p\) leaves transverse divisibility by \(p^{j-1}\).
For the observations \(V_j/p^{h-j}\), the low argument and
a transverse value are
\[
                  \binom hj w^j\bar x,\qquad
                   p^j Q_{j,y}=C(w)x .                              \tag{7}
\]
Use the coefficient of degree \(j\) in the identically zero
minors, and previous transverse vanishing, to obtain the last
equality over \(\mathbb Q\), with one row per step.

Choose one step per \(w^j\bmod p\), losing at most \(j\).
The basis and extra-vector count in §3 applies unchanged,
this time with the step variable \(w^j\bmod p\), and true
rational coefficients \(X_*^{-1}x\) with \(p\)-unit denominator.
Apply the rational dilation graph test for each transverse
coordinate. Each basis column over the common steps has subpower
many actual transverse values. Adding these \(k\) columns with
**independent** step choices gives \(p^{k-o(1)}\) different
horizontal residues in a fixed fold with only \(p^{o(1)}\)
transverse values. Keep one common transverse value at the same
exponent. Add this slice to one representative per transverse
value of (6). The resulting fold has size at most \(p^{k+o(1)}\)
by the vertical-fibre bound. Thus (6) has subpower many
transverse values, as asserted. In (7) a nonzero rational
row would violate this: clear denominators and divide by the
coefficient gcd to get a primitive integer row, nonzero modulo
\(p\), contradicting the affine cap for \(P^{\delta-o(1)}\)
leading vectors at the step. This proves the vanishing at \(j\).

For every \(j\), the basis sums in (7) now give
\(p^{k-o(1)}\) distinct residues of **actual** horizontal points
in \(K_{h-j}(k)\). Multiply them by \(p^{h-j}\), choose
independently at each \(j\), and add the rich portion of
\(p^h K_h(2)\). The sums are distinct by successive digits
and are horizontal points of \(D_{kh+2}\), numbering at least
\(P^{kh+\delta-o(1)}\). This contradicts (2) by the kernel
bound on that rational plane and proves (1).

For subpower doubling, the comparable-integer extension follows by
the [maximum principle](original-planar-prime-powers.md#2-maximum-exponents-and-a-progression-supply)
at dimension three: the physical stencil is coordinatewise, a gcd
\(g\) costs at most \(g^{3h}\), and the transfer identifies the
maximum exponent with the typical prime exponent. An ordinary
subsequence argument handles varying profile exponents.

[True moment application](../checkpoints/original-three-prime-powers.md)
· [finite tests](../experiments/original_three_prime_powers.py)
