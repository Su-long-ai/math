# Nonpure fixed-head cubic surfaces: all Picard jumps can be paid on the actual stock

**Unrestricted scalar eighth moment OPEN.** Fix a nonzero integer \(\kappa\) and \(f(T)=T^3+\kappa T\). In any genuine nonzero exact score box \(S\), for all but \(M^{o(1)}\) physical heads \(h\) of height \(O(M)\), the genuine other three signed root slots lie on a smooth fixed-head cubic surface of Picard rank one over \(\mathbf Q\):
\[
  X_\ell:\ X_1^3+X_2^3+X_3^3+
        \kappa(X_1+X_2+X_3)Z^2=\ell Z^3,\qquad
        \ell=S-f(h).
\tag{1}
\]
Thus **every supplied rational one-place curve** on such a surface has degree \(3m\) and is the section by a degree-\(m\) form whose leading affine part is \((X_i+X_j)^m\), up to the original cubic equation and scale. This is a structural gate on still-live nonpure heads, not a theorem that all these sections or all original octets are already paid. The rank is the rational invariant rank, not the geometric rank seven. Use the [pure log rigidity result](https://github.com/Su-long-ai/math/blob/8bc37bcf143a07758bca3ba508ee80333bbba15b/notes/support-pure-log-rigidity-all-rational-head-carriers.md) for \(\kappa=0\).

## 1. The actual 27 lines and their two successive fields

We may remove \(\ell=0\) and the four geometric levels \(27\ell^2/\kappa^3=-4,-36\). There are boundedly many actual heads here at fixed \(S\). The latter are precisely the singular levels of (1), as the affine gradient requires \(f'(X_i)=0\) for each slot and the boundary is smooth.

Write \(a=(a_1,a_2,a_3)\) for a line's boundary direction. It lies on the fixed Fermat cubic \(D:X_1^3+X_2^3+X_3^3=0\). A direction with some zero coordinate is, up to permutations and scale, \((1,-\omega,0)\), \(\omega^3=1\). In an affine line \(aT+b\), the leading quadratic coefficient of the equation forces \(b_1+\omega^2 b_2=0\); the remaining linear coefficient then forces \(\kappa(1-\omega)=0\). Thus exactly \(\omega=1\) arises, and the nine lines are \(X_i+X_j=0,\ f(X_k)=\ell\). For each of three coordinate roles their three lines meet at their common projective infinity point. If \(f(T)-\ell\) is reducible over \(\mathbf Q\), it has an integral root \(z\) by monicity. All such heads at the fixed \(S\ne0\) cost \(M^{o(1)}\) by the nonzero ordinary divisor \(h+z\mid S=f(h)+f(z)\), since after the sum is specified the equation is quadratic. Thereafter each of the nine-line triples is a single, pairwise intersecting Galois orbit.

For all other lines, \(\sum a_i\ne0\) (otherwise \(3a_1a_2a_3=0\)); normalize it to 1 and shift the affine line parameter so \(\sum b_i=0\). The \(T^2\) coefficient now gives \(b_i=\theta q_i\), with \(q_i=a_j^2-a_k^2\) cyclically. Not all \(a_i^2\) coincide, since the cubes of three signed equal nonzero complex numbers cannot sum to zero. Set
\[
 u=\sum_{i<j}a_i a_j,\qquad v=1-3u,\qquad
 \nu=4+1/v,\qquad \mu=27\ell^2/\kappa^3 .
\]
The cubic at infinity gives \(\prod a_i=u-\frac13\). The two symmetric identities are
\[
 B=\sum a_i q_i^2=v/3,\qquad
 (q_1q_2q_3)^2=-(5-24u+24u^2+12u^3)/27.
\]
The second also follows from the discriminant of the \(a_i\) cubic times \(\prod (a_i+a_j)^2=1/9\). The linear and constant coefficients of the true line equation are \(3\theta^2B+\kappa=0\) and \(3\theta^3q_1q_2q_3=\ell\). Here \(v\ne0\), and \(\theta=\ell/(3\theta^2q_1q_2q_3)\) is determined by the ordered directions over the same field. Eliminating yields two successive cubic names
\[
 \nu^3-12\nu-20=\mu,\qquad
 T^3-T^2+uT-u+1/3=0\quad(T=a_i).
\tag{2}
\]
Indeed the ratio before translating \(1/v\) is \(27\ell^2/\kappa^3=(1/v)^3+12(1/v)^2+36(1/v)-4\). Outside the listed levels both cubics have simple roots; \(a_i=0\) would give \(u=1/3\), already impossible. Conversely the indicated \(\theta\) gives each genuine line. Three \(\nu\)'s times six ordered triples give precisely the other 18. In particular the field of such a line contains its \(\nu\) and all three ordered roots, not just a symmetric one.

## 2. Geometric splitting and the three fixed arithmetic parameter curves

Work over an algebraically closed field \(k\) of characteristic zero here. Put \(\nu=2(t+t^{-1})\), so the top splitting field is
\[
 K=k(t,\ell),\quad \mu=8(t^3+t^{-3})-20.
\tag{3}
\]
It has Galois group \(S_3\) over \(k(\ell)\), acting by \(t\mapsto\omega t\), \(t\mapsto1/t\) for a primitive cube root \(\omega\). The field has degree six: over \(k(t)\) the square root \(\ell\) ramifies at the six simple zeros and at \(0,\infty\), and \(\ell\) has exactly two poles of order three on this latter double cover. In (2) depress the \(a_i\)-cubic and set \(W=(t-1)(3a_i-1)\). It becomes
\[
 W^3-\frac32 t W+t^3-1=0.
\tag{4}
\]
This cubic is irreducible over \(k(t)\): a rational root would be a polynomial of degree at most one, \(W=at+b\), by monicity and leading degree. Coefficients require \(a^3=-1,\ b^3=1,\ ab=1/2\), impossible. Cubic irreducibility persists over quadratic \(K/k(t)\). Its discriminant is \(-27(t^6-\frac52t^3+1)\), of squareclass \(t\) over \(K\) by (3). This class is nontrivial there: the double extension \(k(t)(\sqrt t)\) has only \(0,\infty\) ramification, unlike \(K\). Therefore the three letter roots of (4) have Galois group \(S_3\) over \(K\).

The extensions of the two top actions to every letter simultaneously are
\[
 \rho:(t,W)\longmapsto(\omega t,\omega^2 W),\qquad
 \sigma:(t,W)\longmapsto(1/t,-W/t).
\]
They satisfy \(\rho^3=\sigma^2=1,\ \sigma\rho\sigma=\rho^{-1}\), and commute with all internal letter permutations. They are genuine automorphisms: they respect the ordered distinct root equations of (4), whose ordered splitting cover is integral over \(K\) by its full \(S_3\). This gives the full product \(S_3^{\rm top}\times S_3^{\rm letters}\), not the unrestricted wreath product.

Consider the degree-27 finite étale cover over the open \(\ell\)-line whose labels choose one root \(a_i\) above **each** of the three \(\nu\)'s in (2). This is the restriction of scalars of the second cubic cover along the first and is defined over \(\mathbf Q\). Equations (3)–(4) identify its geometric fibre with functions from three top slots to three common letters. The full product acts by permuting domain and range. There are three geometric orbits: constant (degree 3), exactly two equal (degree 18), and bijective (degree 6). The degrees are distinct, so each orbit component is defined over \(\mathbf Q\).

The only inertia types in the product on this parameter cover are:

* At \(\ell=\infty\): \((3,3)\). Above \(t=\infty\) the leading \(W/t\) roots of \(X^3=-1\) are separate and unramified; the displayed top lift rotates them, so inertia fixing a selected point has to combine with a nontrivial letter 3-cycle. The same type holds over \(t=0\).
* At each of the two points \(\mu=-4\): \((2,2)\). One can use \(t=1\) and inversion. The letters are unramified and specialize to \(0,\pm\sqrt{3/2}\); the displayed lift exchanges the latter two. To fix a selected ordered-root specialization the inertia is compensated by that transposition.
* At each of the two points \(\mu=-36\): \((2,1)\). At \(t=-1\), inversion is the identity on all letter specializations and the cubic is unramified there.
* The simple discriminant zeros of (4) have ordinary two-sheet inertia over \(k(t)\), killed by the tame quadratic in (3), and map to \(\ell=0\), where the top \(\ell\)-cover is itself unramified. At \(t=0,\infty\) the specialization just described is unramified in the letter cover over \(K\). There are no other branch values.

The fixed point counts on the three orbits are
\[
\begin{array}{c|rrrr|r}
 &d&(3,3)&(2,2)&(2,1)& g\\ \hline
 \text{constant}&3&0&1&3&0\\
 \text{two equal}&18&0&0&6&4\\
 \text{bijective}&6&3&2&0&1 .
\end{array}
\]
For example a tuple with two equal under a top transposition must have its singleton in the fixed top slot; with a simultaneous letter transposition this cannot fix both distinct letters. At \((3,3)\) only equivariant bijections can be fixed. The genera follow by Riemann–Hurwitz using one order-three point and twice each order-two point. The proof uses these fixed *geometric* base covers and no arithmetic-specialization Galois assumption.

The constant component introduces no unpaid label. Its function
\[
 V=2W^2/t=(\nu-4)(3a_i-1)^2
\]
is unchanged by all top actions and equals the same value at the three slots for a constant choice. It is expressed in the original rational slot labels in the equality above. Squaring \(W(W^2-\frac32t)=1-t^3\) gives
\[
             (V-1)^2(V-4)=\mu .
\tag{5}
\]
A rational constant choice therefore yields rational \(V\). For \(\ell\ne0\), \(f(3\ell/[\kappa(V-1)])=\ell\), checked directly with (5), so this is precisely the already paid reducible \(f(T)-\ell\) branch.

## 3. Paying the actual Picard exceptions

The rational-\(\nu\) branch of (2) lies on one fixed smooth genus-one curve over \(\mathbf Q\) for the given \(\kappa\). The second and third components in the table are fixed curves of genera 4 and 1 over \(\mathbf Q\). Their rational points over \(\ell\) of height \(O(M^3)\) number polylogarithmically in \(M\). One can use the fixed Jacobian and Mordell–Weil: choose one rational point if any, embed the normalization via its Abel–Jacobi map, and use height comparison with the finite \(\ell\)-map (pullback of \(\mathcal O(1)\) is ample) to give canonical height \(O(\log M)\). Count a ball in a fixed Mordell–Weil lattice. This makes **no** rank assertion for a family varying with \(S\): these covers depend on \(\kappa\) alone. All removals over exceptional base values in constructing the covers cost only a bounded number of additional heads. Since \(S-f(h)=\ell\) has at most three roots for each specified \(\ell\), the same subpower bound applies to the heads in each true fixed \(S\).

Remove these heads and the initial divisor exceptions. Now the first polynomial in (2) is irreducible. If an orbit of a line among the 18 had size at most six, its line field, containing the cubic \(K_\nu=\mathbf Q(\nu)\), would have relative degree at most two. The three ordered coordinate roots are in that field, so the second cubic in (2) must have a root in \(K_\nu\). Choosing that root and its Galois conjugates supplies a rational point of the section cover in §2, including when the other two roots are not rational over \(K_\nu\). Every one of its three components has just been paid. Therefore all orbits among the 18 have at least nine lines; such an orbit cannot be disjoint on a smooth cubic surface (its geometric Picard rank is 7 and at most six skew lines are possible). The nine easy lines have intersecting orbits. By the [Kollár–Smith–Corti criterion, Theorem 2.2](https://sites.lsa.umich.edu/kesmith/wp-content/uploads/sites/1309/2024/07/janosoctober97.dvi.pdf#page=12), which characterizes rational Picard rank one by absence of a Galois orbit of disjoint lines, the retained surface has rank one.

For the real dyad with weights \(a_e\asymp1,\ W_*\gg NU^2/L,\ P R=U\), each exceptional true head in a fixed \(S\) allows at most \(Ln\) actual target rows (choose its physical mate, then solve the complementary nonzero actual cubic difference by its ordinary gap divisor). Each has at most \(LR\) original neighbors in its actual score cell at each fixed \(B,p\), so the entire removed original weighted fraction is \(\ll L n/U\). Before any prime naming one can also sum over a whole true opposite quartet \(E\) giving \(S\), for an absolute \(Ln^5\) payment. Here \(L=M^{o(1)}\) and the same score-injective private sector as in the old dyad is used.

## 4. Exact one-place section consequence and remaining branch

Let a retained geometrically rational \(\mathbf Q\)-curve have one point on its normalization over \(D\). That point is \(\mathbf Q\)-rational, so its Fermat infinity image is, up to roles, \(P=(1:-1:0:0)\) by Fermat's exponent-three theorem. Picard rank one, the primitivity of \(H\) (since \(H^2=3\)), and equality of numerical/linear equivalence on the geometric del Pezzo give its divisor class \(mH\). A degree-\(m\) homogeneous form on the ambient \(\mathbf P^3\) cuts out the curve on \(X_\ell\), up to adding a multiple of the cubic: the restriction is surjective by the hypersurface sequence, and the line of sections vanishing on the actual \(\mathbf Q\)-curve is rational. On \(D\) its intersection divisor is \(3mP\). The tangent \(X_1+X_2=0\) at this Fermat flex cuts \(3P\) on \(D\). Thus the leading degree-\(m\) form agrees on \(D\), up to scale, with \((X_1+X_2)^m\). Subtracting the corresponding multiple of the full equation of (1) removes precisely their leading difference. In affine coordinates we have
\[
                 (X_1+X_2)^m+\{\text{terms of total degree}<m\}=0.
\]
In particular the first remaining nonpure raw degree 6 after the [degree-five gate](https://github.com/Su-long-ai/math/blob/24d698a1e46ace47b620cd99bf3a6ac272262942/notes/support-prime-late-fixed-head-rational-degree-gate.md) must be a quadric of this type. In the polynomial normalization write \(r=X_1+X_2,\ W=X_1-X_2,\ C=X_3\). At this degree \(\deg(r,W,C)=(3,6,5)\) by the earlier degree balance (the constant-\(r\) critical chart has degree 3). The degree-6 leading term \(r^2\) forces nonzero linear \(W\) coefficient in the quadric, so \(W\in\operatorname{span}_{\mathbf Q}\{r^2,r,C,1\}\). Further exclusion of that exact receiver when \(W\) has nonzero \(C\) coefficient remains separate, as does supply of any low-degree curve from the original rainbow stock. No nonprincipal signed lower follows.

[Regression](../experiments/check_support_nonpure_fixed_head_picard.js): 102 split modular generic test states, 1,836 verified literal lines and 918 readouts \(f(3\ell/[\kappa(V-1)])=\ell\); explicit independent fixed-point enumeration of the 27 labels gives genera \(0,4,1\). The regression checks transformations and inertia cycle counts, not arithmetic Sato–Tate, distribution of actual heads, or the main theorem.
