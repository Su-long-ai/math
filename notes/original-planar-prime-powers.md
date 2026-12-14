# Typical prime powers for a two-coordinate low-growth integer alphabet

**PROVED.** The [rational projection profile](original-vector-projection-profile.md)
extends to every fixed positive power in dimension two. The proof does
not assume that the best rational line has a rich fibre. Its main case
is precisely when **no** such line is available. This resolves the
prime-power question in the [joint-residue checkpoint](../checkpoints/original-vector-projection-profile.md),
not the unrestricted scalar eighth moment.

## 1. Statement and reduction

Let \(P\to\infty,\ h\ge1\) fixed integral, \(C>0\) fixed,
\(A\subset[-P^C,P^C]^2\cap\mathbb Z^2\) nonempty,
\(|A+A|\le P^{o(1)}|A|\). Put
\[
 B_A(m)=\min\left(|A|,\ m^2,\ m\min_{\dim V=1}|A/V|\right),
\]
where \(V\) is a rational line through zero and the quotient counts
cosets hit. For almost every prime \(p\in[P,2P]\),
\[
           \boxed{\qquad |A\bmod p^h|=P^{o(1)} B_A(p^h).\qquad}       \tag{1}
\]
Likewise for almost every positive integer in any fixed
\([cP,C_1P]\), \(0<c<C_1\). This means the exceptions at each
fixed exponent loss are \(o(P/\log P)\) primes or \(o(P)\) integers,
respectively. We do not claim a power saving for the exceptions.
The upper bound with factor 1 is immediate by reducing the lattice
on a rational line modulo \(p^h\). The case \(h=1\) is already known
here; the argument below also identifies the obstruction for \(h>1\).

We work on subsequences and write \(L=P^{o(1)}\) for changing
losses. Fixed folds can be arbitrarily large but are fixed before
\(P\to\infty\). Plünnecke–Ruzsa gives \(|j(A-A)|\le L|A|\)
for every such \(j\); likewise for an extra summand \(A\). For
any homomorphism, the image of such a fold has size at most \(L\)
times the size of the image of \(A\): add a largest fibre on \(A\)
to representatives of the image of the fold. The analogous upper
for the intersection with the kernel is \(L|A|/|\operatorname{im}A|\)
by adding representatives from \(A\). We use both observations also
with maps depending on \(P\).

Write \(|A|=P^{b+o(1)}\), passing to a subsequence. We reduce to
\[
 b\le 2h,\qquad
       |A|/|A/V|\le P^{h+o(1)}\quad\text{uniformly in all lines }V.  \tag{2}
\]
* If some line has weight \(|A|/|A/V|\ge P^{h-o(1)}\), use a
  maximizing line. It has a nonzero difference in \(A-A\), so
  a polynomial-height integral normal \(\pi\) may be used. The
  alphabet \((A-A)\cap V\) has size between the weight and \(L\)
  times the weight, and has subpower doubling by the kernel bound.
  Project it injectively onto one coordinate. The
  [scalar power theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md)
  gives \(p^h/L\) residues there and at least
  \(\min(p^h,|A/V|)/L\) on \(\pi A\), on the same primes.
  Adding actual representatives gives the product in a fixed fold
  of \(A\), proving (1).
* If \(b>2h\), choose a polynomial-height integer linear form
  injective on \(A\). Some prime \(l\asymp P^{b-2h}\) gives at
  least \(l/L\) residues of this form, by the elementary pair
  count of [§5 here](original-vector-projection-profile.md#5-thinning-the-host-not-just-its-sample).
  A largest fibre has size \(P^{2h+o(1)}\), has subpower doubling
  by the kernel bound and inherits the line upper of (2) from the
  original largest fibres. A lower bound on this subset suffices.

These reductions can be made on any putative failing subsequence,
taking a further subsequence whenever necessary.

## 2. Maximum exponents, and a progression supply

For the rest of the proof assume (2). For a fixed finite range of
integers \(j\ge1\) including one greater than \(C+2h+3\), pass to
a subsequence on which
\[
 H_j=\lim\max_{P\le m\le2P}\log_P |A\bmod m^j|,\qquad
 H_0=0,\qquad c_j=H_j-H_{j-1}.
\]
Here and below moduli are integral. We have \(0\le c_j\le2\)
and \(H_j=b\) for \(j>C+1\).

**Maximum principle.** For each \(j\), at all but a vanishing
fraction of the primes in the dyad the exponent is \(H_j+o(1)\).
It is also \(H_j+o(1)\) at almost all integers of any fixed
comparable scale, and at most \(H_j+o(1)\) uniformly over those
integers. This is a consequence of the
[physical extrapolation proof, §§1–3](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md),
not an assumption of the scalar formula in two dimensions. Start
from a maximizing modulus. The stencil injection there applies
coordinate by coordinate; a common divisor \(g\) costs \(g^{2j}\)
in image size instead of \(g^j\), so take the tolerance for
\(\log_P g\) smaller by the corresponding constant. The image-fold
upper is §1 above. The integer count therefore propagates any
achieved exponent to almost all comparable integers. Starting in
the other direction excludes a higher exponent anywhere on any
fixed comparable scale. The prime transfer in §3 of that proof
then applies with this maximum exponent. A finite list of \(j\)'s
works together. Pass to sufficiently slow diagonals whenever
writing the losses as \(o(1)\).

For clarity, the other progression input we use is:
for every fixed \(l\ge3\), any set of \(\gg P/\log P\) primes
in the dyad contains \(P^{2-o(1)}\) nonconstant increasing
\(l\)-term progressions. This follows from
[Green–Tao, Proposition 6.4](https://arxiv.org/pdf/math/0606088#page=25)
and [Conlon–Fox–Zhao, Definition 4.2 and Theorem 4.3](https://arxiv.org/pdf/1403.2957#page=8)
exactly as in the cited transfer: pigeonhole one reduced residue
class modulo a sufficiently slowly growing product of small
primes, majorize a fixed multiple of the normalized prime weights
on that subset by the linear-forms majorant, and apply relative
Szemerédi at the fixed length \(l\). The cyclic group has size
\(P^{1-o(1)}\) and can be taken a sufficiently large constant
times the length in the chosen residue class. The supported
progressions lift to genuine progressions, the weights are
\(P^{o(1)}\), and zero step contributes negligibly. Reverse if
necessary. In particular there exists **one** starting prime
with \(P^{1-o(1)}\) distinct steps inside the specified subset.
We will apply this implication to a hypothetical positive-density
set of failures at the next precision, not assume every prime
has this many extensions.

Use \(D_t=t(A-A)\) and the following genuine physical kernels
and letters:
\[
 K_j(t)=\{z\in\mathbb Z^2:p^jz\in D_t\},\qquad
 C_j(t)=K_j(t)\bmod p .
\]
At a typical prime as above,
\[
 |K_j(t)|=P^{b-H_j+o(1)},\qquad
 |C_j(t)|=P^{c_{j+1}+o(1)}.                                          \tag{3}
\]
For the first equality translate the largest fibre into the kernel
and use §1. For the second take a largest fibre of the map
\(A\bmod p^{j+1}\to A\bmod p^j\), subtract one base, and for
the upper add representatives modulo \(p^j\) to the lifted
\(p^j C_j(t)\) modulo \(p^{j+1}\). Each residue on \(K_j(t)\)
has at most \(P^{b-H_{j+1}+o(1)}\) lifts by subtraction.
All these estimates work for any prescribed fixed enlargement of
\(t\).

## 3. A large leading alphabet for every step

Fix \(j\ge1\), a typical prime \(p\), and any positive step
\(w\le P\) coprime to \(p\). Take a large fixed integer \(D\)
and \(R\) sufficiently large in terms of \(C,h,j\), independent
of \(D\). Encode all polynomials
\[
 U(Z)=\sum_{i=0}^{D-1} a_i Z^i,\qquad a_i\in A,
\]
by their \(D+R\) values \(U(s)\bmod(p+ws)^j\) for
\(1\le s\le D+R\). Each value has at most \(P^{H_j+o(1)}\)
choices by §2 and the fixed-fold inequality. A largest
joint fibre has size at least
\[
                         P^{(b-H_j)D-RH_j-o(1)}.                     \tag{4}
\]
For every difference \(V\) within that fibre,
\[
                       V(Z)=(p+wZ)^j Q(Z),\quad Q\in\mathbb Z[Z]^2. \tag{5}
\]
Indeed the factors \(p+ws\) are prime to \(w\) and have pairwise gcd
dividing differences of indices. They divide each coordinate of
\(w^{D-1}V(-p/w)\), an integer of height \(O_D(P^{D-1+C})\).
Their lcm forces vanishing. Divide by the primitive linear factor,
use Gauss's lemma and repeat, exactly as in the
[step-uniform injection](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md#1-a-step-uniform-injection).
The coefficient heights of \(Q\) are \(O_{D,j,C}(P^C)\),
by the low-to-high division recurrence using \(w/p=O(1)\).

View the fibre as a tree on coefficients in increasing order.
Some common prefix has at least the \(D\)-th root of the fibre
size in distinct next entries. Choose one continuation per entry,
subtract one common base, and remove the initial factor \(Z^i\)
from every difference. This preserves (5) by coprimality over
\(\mathbb Q[Z]\) and primitivity. Write the resulting polynomials
again as \(V\), so their coefficients lie in \(D_1\).
The vectors \(z=Q(0)\in K_j(1)\) are distinct, and
\[
         \tau=[Z]V/p^{j-1}=j w z+p[Z]Q\ \in K_{j-1}(1).               \tag{6}
\]
Taking \(D\) sufficiently slowly to infinity produces
\(P^{b-H_j-o(1)}\) such \(z\)'s for each \(w\) under consideration.
The argument continues to work after a subpower loss in (4).

## 4. First precision: only one direction can carry the next letter

Suppose \(c_j<2,\ c_{j+1}>0\). For every such step, (6) supplies
\(P^{c_{j+1}-o(1)}\) different **nonzero** residues
\(z_0\in C_j(1)\) with \(jw z_0\in C_{j-1}(1)\), by (3).
For each nonzero residue the multiples as \(w\) varies are
distinct up to bounded multiplicity. Call a line through zero
rich if it contains at least \(P^{1-\eta}\) points of \(C_{j-1}(1)\),
where \(0<2\eta<2-c_j\). At most one such line exists: two
different ones give \(P^{2-2\eta}\) points by addition inside
\(C_{j-1}(2)\). The other lines together account for at most
\(O(P^{c_{j+1}+1-\eta+o(1)})\) incidences. We conclude
\[
 c_j\ge1,\quad c_{j+1}\le1,\quad
       |C_j(1)\cap L_p|\ge P^{c_{j+1}-o(1)}                           \tag{7}
\]
on the rich line \(L_p\). Adding a representative of each coset
to this last set bounds the number of \(L_p\)-cosets meeting
\(C_j(t)\) by \(P^{o(1)}\), for every fixed \(t\).
In particular a letter of size exponent below one cannot be
followed by any positive letter (apply the argument successively
also to zeros).

Assume for contradiction that \(H_h<b\le2h\). If \(c_h=2\), a
previous deficient letter would have been followed eventually by a
letter larger than one, contrary to (7) or the no-restart assertion.
Therefore \(c_h<2\). We have
\[
             \delta=b-H_h>0,\qquad c_{h+1}>0,                         \tag{8}
\]
since the exponents eventually reach \(b\). By (7) the kernel
\(K_h(t)\) lies in subpower many parallel lines modulo \(p\).
The following part proves that this direction **lifts through
every fixed precision and then costs all \(h\) lower digits
on an actual rational line**, even if it varies with \(p\).

[Direction lifting and the contradiction](original-planar-prime-powers-lift.md)
· [application](../checkpoints/original-planar-prime-powers.md)
· [finite arithmetic](../experiments/original_planar_prime_powers.py)
