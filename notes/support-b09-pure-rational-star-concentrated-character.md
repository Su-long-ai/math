# Pure inert rational-star concentration: fixed characters on the actual same-curve crossed matrix

**Proved in this stated concentrated subclass.** On the original
native \(p\mid t\), assume the pure cubic, \(p\equiv2\bmod3\),
and a bounded-degree star curve \(X\) birational to its variable
head \(x\), with both genuine witness chords rational functions of
\(x\) over \(\mathbf F_p\). Outside a bounded menu of fixed-anchor
slopes (depending only on the degree bound), the original crossed
\(H_1/H_2\) matrix on \(X\times X\) has a private simple mixed
divisor. For every **fixed** nonprincipal character its complete
one-curve \(S_4^4\) is \(O(p^3)\), and the old product weights on
a diffuse same-curve true-star roster give an actual crossed
character gain after full-support holes are enforced. We do not
assert that the original high C4 mass concentrates on such an \(X\)
or uses inert primes. Higher-degree projections \(X\to x\),
inter-curve matrices and the nonpure cubic are not settled here.
The unrestricted scalar theorem remains OPEN.

## 1. Exact carrier and crossed phase

Continue the
[true fixed-left double-anchor crossed-star
formula](https://github.com/Su-long-ai/math/blob/736c8509ab0de7943266b04913fa92a4612789a1/notes/support-b09-crossed-star-target-image-rigidity.md).
Both fixed anchors \(r,s\) are nonzero residues here, and
\(K=s-r,\ g=s^3-r^3,\ q=Q(r,s)/K=g/K^2\) are units. Keep the
original literal field \(\phi\), \(Q(a,b)=a^2+ab+b^2\), and the
actual two witness functions
\[
 d_c(x)=(U_c(x),V_c(x)),\qquad
 U_c(x)^3-V_c(x)^3=\epsilon(x^3-c^3),\quad c=r,s,\quad\epsilon=\pm1 .
                                                                    \tag{1}
\]
The fixed sign just keeps the orientation convention of the
old box; in the fixed-left \(d=f(\text{first})-f(\text{second})\)
convention, it is \(-1\). The exact integer witness scores have
their original nonzero switch and do **not** become identities
at \(t=0\) over the integers. Equation (1) is only their reduction
at the old \(p\mid t\).

After the original separate row/column units, the crossed ratio
is
\[
 R(x,y)= -S_{r,s}(x,y)
 \frac{\phi(d_s(x),d_r(y))}{\phi(d_r(x),d_s(y))}.                   \tag{2}
\]
The source factor has its simple mixed zero on
\[
 \Gamma:\quad Q(x,y)=q(y-x),\qquad y^3-x^3=q(y-x)^2.                \tag{3}
\]
Indeed its opposite switched factor and the two ordinary
determinants do not contain this conic, by the explicit formulas
and the primitive infinite slopes in the linked note.
The pure conic is nonsingular since \(q\ne0\).
We show that none of the four target numerator/denominator
factors in (2) modifies this divisor outside the stated anchor
menu. It is essential to check **both** target switched factors:
their constant terms below have different signs.

## 2. Shape at infinity of a genuine pure rational section

For one anchored witness put \(C=-\epsilon c^3\ne0\) and
\(B_C: W^3=\epsilon x^3+C\), a smooth Fermat genus-one curve.
The normalized rational section
\[
 \Phi:B_C\longrightarrow E:\ u^3-v^3=1,\qquad
             (u,v)=(U/W,V/W)
\]
extends on the smooth projective curves. It is nonconstant:
the equivariance under
\(\tau_B:(x,W)\mapsto(x,\omega W)\) is
\(\Phi\tau_B=\tau_E\Phi\), with
\(\tau_E(u,v)=(\omega^{-1}u,\omega^{-1}v)\);
no affine point of \(E\) is fixed by \(\tau_E\).
Use as source origin the rational infinity \(W/x=\epsilon\)
and as target origin the parallel infinity. Let \(Q_0\) be the
image of the source origin and write \(\Phi=m+Q_0\) with \(m\)
a homomorphism after normalizing the domain. One convenient
canonical domain isomorphism is
\[
 \eta=(W/\lambda,\epsilon x/\lambda),\qquad \lambda=-\epsilon c,
 \quad \lambda^3=C;
\]
it sends the chosen origin to the target origin.

For the elementary CM comparison, the multiplier of \(\tau_B\)
on \(dx/W^2\) is \(\omega\), and that of \(\tau_E\) on \(du/v^2\)
is also \(\omega\). So in this normalization they have the
same origin-preserving automorphism \(J\) as linear part.
Origin-preserving automorphisms of an elliptic curve in
characteristic \(>3\) are faithful on the invariant differential
(equivalently use the usual \(x\mapsto c^2x,y\mapsto c^3y\) form).
The translation part \(L_0=\tau_B(O_B)\) is an infinity flex and
is fixed by the linear multiplier \(J\): the inverse linear
map is \(\sigma_B:(x,W)\mapsto(\omega x,\omega W)\), which
fixes every infinity. Equivariance says \(mJ=Jm\) and
\((J-1)Q_0=m(L_0)\). Since \(J^2+J+1=0\),
\((J-1)^2=-3J\), so \(Q_0\) is a 3-torsion flex.

For the inert field and actual functions over \(\mathbf F_p\),
\(m\) is in fact multiplication by an integer. Here no
supersingular classification beyond the elementary Tate-module
faithfulness is needed (see
[Tate 1966, §1](https://pazuki.perso.math.cnrs.fr/index_fichiers/Tate66.pdf#page=1)).
On the two-dimensional prime-to-\(p\) Tate space, Frobenius
interchanges the two primitive \(J\)-eigenspaces because
\(p\equiv2\bmod3\). A matrix commuting with both is scalar.
The scalar is rational by the integer elliptic endomorphism trace
and is an integer by the integer degree (its square).
Faithfulness also follows immediately from the fact that a nonzero
isogeny cannot kill all \(\ell^j\)-torsion. Thus \(m=[m_0]\)
with \(|m_0|\) bounded by the degree of the rational section.
For \(p\) sufficiently large depending on that bound the
nonconstant morphism is separable, hence unramified.

The rational 3-flexes of this inert Fermat model are
\(Q_0=(0,-1),(1,0)\), and the parallel infinity. Their three
cases give the following exact weight laws at \(x\mapsto\omega x\):
\[
 \begin{array}{c|c|c}
 Q_0 & (U(\omega x),V(\omega x)) & \text{expansion at }x=\infty\\ \hline
 (0,-1)& (U(x),\omega V(x))&
      U=A+O(x^{-3}),\quad V=b x+O(x^{-2})\\
 (1,0)&(\omega U(x),V(x))&
      U=b x+O(x^{-2}),\quad V=A+O(x^{-3})\\
 \text{parallel infinity}&(\omega^2 U(x),\omega^2 V(x))&
      U=a x^2+O(x^{-1}),\quad V=a x^2+O(x^{-1}).
 \end{array}                                                     \tag{4}
\]
For the laws, \(\Phi\sigma_B\) differs from \(\Phi\) by the
origin-multiplier \(\omega^{-1}\) about its image \(Q_0\).
At the displayed flexes the three actual automorphisms realizing
that multiplier are \((u,v)\mapsto(\omega^{-1}u,v)\),
\((u,v)\mapsto(u,\omega^{-1}v)\), and
\((u,v)\mapsto(\omega u,\omega v)\). Multiplying back by
\(W\mapsto\omega W\) gives (4). The nonzero leading values follow
from the local poles/zeros of the two affine coordinates at the
flex and the unramified morphism. In the third case the leading
coefficients must agree since \(p\) is inert and both coefficients
belong to \(\mathbf F_p\).

In the bounded-head case \(b=-\epsilon\), and in the bounded-tail
case \(b=\epsilon\); both growing coefficients are the common
cube root determined by (1). The bounded value in either case is
\[
                              A=m_0\epsilon c .                   \tag{5}
\]
For example near the normalized source infinity take
\(h=1/v_B=\lambda/(\epsilon x)\).
Then \(du_B/v_B^2=-dh+O(h^3)dh\).
At either finite rational flex the vanishing coordinate is a
local parameter with module-one differential, so its leading
value after \([m_0]+Q_0\) is \(-m_0h\).
Multiplying by \(W\sim\epsilon x\) yields \(-m_0\lambda\), or (5).

Neither \(|m_0|=1\) section is permitted on a true private star.
A degree-one map of the two plane Fermat cubics taking a flex to
a flex is projective linear by the hyperplane class \(3O\).
The Hessian coordinate triangle forces it to be monomial.
For both resulting raw coordinates \(W u',W v'\) to be invariant
under the source \(W\mapsto\omega W\), the new homogeneous
denominator has to be the old \(W\). Thus the two raw coordinates
are a constant and \(\pm x\); the old signed raw/score dictionary
excludes the latter as a private witness leaf. This rules out
the degree-one equality cases, **not** all rational
multiplication sections.

## 3. Target head and ordinary factors cannot contain the mixed conic

Put \(X_0=x+q,\ Y_0=y-q\) on \(\Gamma\), so
\(X_0^2+X_0Y_0+Y_0^2=q^2\). Its two quadratic coordinate
involutions permute \(X_0,Y_0,-X_0-Y_0\), generating \(S_3\).
Thus the intersection of the two coordinate rational fields is
\[
 \bar k(x)\cap\bar k(y)=
 \bar k((x+q)^3-q^2(x+q))
 =\bar k((y-q)^3-q^2(y-q))
                                                                    \tag{6}
\]
inside \(\bar k(\Gamma)\). Indeed their common cubic value is the
product of those three roots and gives index six in the conic
function field, exactly the permutation group order. Each cubic
coordinate extension in (6) is nongalois (its degree-three map
has a simple finite ramification point).

For a target head coincidence along \(\Gamma\), the cube of one
actual head function \(U_c(x)\) would belong to the field in (6).
Since a cube-root subextension of a nongalois cubic cannot
generate that cubic (over the algebraically closed constants),
\(U_c\) itself would descend. Its pole order at infinity from (4)
is at most two, so descent to the totally ramified cubic at
infinity forces the bounded case. Then \(U_c(\omega x)=U_c(x)\).
A nonconstant bounded function of
\((x+q)^3-q^2(x+q)=x^3+3qx^2+2q^2x\)
has a first nonconstant term \(c x^{-3j}\), followed by the
nonzero \(x^{-3j-1}\) coefficient \(-3jq c\) (the next possible
base-function term begins at \(x^{-3j-3}\)).
For \(p\) above the degree bound this contradicts invariance under
\(x\mapsto\omega x\). The same holds on the other shifted axis.
A constant witness head cannot supply a rich actual star
with varying head \(x\): freezing it gives a fixed nonzero exact
binary difference of the companion and \(f(x)\), and the
zero-difference case is removed by old signed-score privacy.
Thus neither target head factor contains \(\Gamma\).

The ordinary target cancellation would identify the two
normalized cofactors
\[
                 \frac{\epsilon(x^3-c^3)}{(U_c-V_c)^2}
\]
across the same conic. Its finite odd-order divisor places are
the three distinct roots of \(x^3-c^3\), independent of the
witness gap. If this function descended to (6), its finite odd
support would be made from entire unramified cubic fibres and
one simple companion over each of the (at most two) finite
critical values; at a double preimage the odd parity is lost.
Exactly three finite odd places must therefore make up one
whole unramified fibre. This is impossible: \(x^3-c^3\) has
zero quadratic coefficient, whereas the cubic map in (6) has
quadratic coefficient \(3q\ne0\). Hence neither ordinary target
factor contains \(\Gamma\).

## 4. Both target switch conditions; the actual finite anchor menu

The two infinity branches of (3) have
\[
 y=\rho x+q(\rho+1)+O(x^{-1}),\qquad \rho^3=1,\ \rho\ne1 .
                                                                    \tag{7}
\]
This follows by comparing the next coefficient in \(Q(x,y)\)
with \(q(y-x)\); the nonzero constant term in (7) is crucial.
Consider either target switch divisor along the conic, comparing
two witness pairs from (4) with actual \(x\) versus \(y\).

* If just one has type \(x^2,x^2\), its two raw coordinates have
  a common center of order \(x^2\) with gap of order \(x^{-1}\).
  For the other pair write \(A,B\), with gap of order \(x\).
  The large-center leading switch term is
  \(2(B-A)N^2\) of order \(x^5\), nonzero; the small gap of the
  large pair contributes only order \(x^3\).
* If both have growing order one but in opposite coordinates,
  the leading switch polynomial in \(\rho\) is proportional to
  \( \rho a d(\rho a+d)\) with \(a,d\ne0\) (transpose gives the
  other case). It cannot vanish at both primitive branches.
* If both have type \(x^2,x^2\), write the two centers \(N,M\)
  with ratio \(z=N/M\), and their small gaps
  \(\delta,\eta\). The exact scores give
  \(\delta=\epsilon y^3/(3N^2)+O(x^{-4})\),
  \(\eta=\epsilon x^3/(3M^2)+O(x^{-4})\).
  The linear terms of the switch in these two gaps are
  \[
  \delta(-N^2+2NM+2M^2)-\eta(2N^2+2NM-M^2).
  \]
  In units \(\epsilon x^3/3\), its first terms are therefore
  \[
  (y/x)^3(-1+2/z+2/z^2)-(2z^2+2z-1)+O(x^{-3}).
  \]
  Vanishing of the leading term at both branches forces
  \(z_0^3=1\) for their limiting center ratios: the leading
  expression factors as \(2(1+z_0)(1-z_0^3)/z_0^2\),
  and the two different ratios cannot both be \(-1\).
  By (4) and (7), if \(c_*=q(\rho+1)\), the expansions are
  \(z=z_0(1+2c_*/(\rho x)+O(x^{-2}))\) and
  \((y/x)^3=1+3c_*/(\rho x)+O(x^{-2})\).
  The coefficient of \(c_*/(\rho x)\) in the expression is
  \(-3-6(z_0+z_0^2)\), which is \(3\) at primitive \(z_0\)
  and \(-15\) at \(1\). It is nonzero at the sufficiently
  large good primes. So this switch cannot vanish identically.

The only remaining case is when the **same** coordinate is
bounded in the two pairs. Its constants are \(A_r,A_s\);
the growing coefficient \(b\) is equal on both axes by inertness.
If the bounded constants agree then their difference is
\(O(x^{-3})\), and the other switch term has a nonzero order-one
contribution \(3A_r^2 b(\rho-1)x\), impossible.
If they differ, vanishing of the switch means the cofactor of
the two bounded coordinates equals that of the growing coordinates.
The former is \(k_0+O(x^{-3})\), and the growing difference is
\(b(y-x)+O(x^{-2})\). The **actual** difference of the two target
scores is
\(\epsilon(q(y-x)^2\pm g)\), where the sign depends on which
of the two opposed witness sides is evaluated at \(y\).
Comparing the divergent term and then the constant term in
the cofactor-times-squared-gaps equation gives
\[
                    (A_s-A_r)^2=\pm b^2 K^2 .                    \tag{8}
\]
For bounded heads the cofactor multiplies
\((A_s-A_r)^2-b^2(y-x)^2\); for bounded tails it multiplies its
negative. Either gives (8) with the appropriate sign.
In particular a nonsquare \(-1\) forbids only the minus case;
it does **not** by itself settle the other target pole.

Via (5), either sign of (8) constrains the native anchors by
one of finitely many linear equations
\[
                   m_s s-m_r r=\gamma(s-r),\qquad
                   \gamma\in\{\pm1,\pm\sqrt{-1}\}\cap\mathbf F_p.
                                                                    \tag{9}
\]
The witness multipliers are bounded signed integers and are
never \(\pm1\) on a private rich chart. Both coefficients in
(9) cannot vanish: the degree-one loophole is already forbidden,
and for large \(p\) a bounded integer cannot square to \(-1\).
This is a uniform slope **menu**, not a claim that (9) suffices
for actual target cancellation. For each true \(r\) it has only
\(O(1)\) possible native \(s\)'s (bad zero coefficient with
\(r\ne0\) gives none), hence \(O(n)\) actual exceptional anchor
pairs on the injective bank, uniformly over bounded-degree charts.

Outside this menu neither target switch contains (3).
Combining with §3, \(R\) has actual order one on the mixed
conic. There is no row or column unit, nor a character power,
which cancels this divisor.

## 5. Fixed character on the actual same-curve signed roster

At generic fixed \(x\), the conic (3) gives a simple zero in
\(y\). For another row \(x'\), requiring its ratio to have any
zero or pole at that chosen \(y\) excludes at most \(O(1)\)
\(x'\)'s, since all rational degrees are bounded (ignore the
bounded horizontal divisor levels on both sides before choosing
\(y\)). Thus every nonprincipal multiplicative character of the
original crossed phase has row correlations \(O(\sqrt p)\)
after completion on this one curve \(\mathbf P^1_x\), by the
[normalized-curve Artin character estimate](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf#page=8)
and the private simple Kummer zero. The bounded exceptional
rows and pairs give only \(O(p^3)\) to the squared Gram sum,
so the complete \(S_4^4\) is \(O(p^3)\).
Field poles and the old zero charts are kept as zero entries.
The optional original separate row/column units and their
character values do not affect the operator norm.

This transfers to a **genuine same-curve fixed-anchor star
roster** without replacing an arbitrary exact crossed admissibility
mask by an algebraic one. Membership of a true star already
includes its two required witness edges to the fixed anchors.
Thus any two independent included stars have all four actual
cross edges. Start with rows internally passing their two full
witness-pool privacy tests. The old working shadow row/column
trims then bound the number of conflicting other rows per
star by \(M^{o(1)}\): each of the fixed star's bounded witness
pool scores occurs through either fixed anchor in only
subpower many other edges, and a nonincident graph anchor
touch has the same price. These are the full original pools,
not just the witnesses surviving the native injective mask.
After those deletions the full-support holes follow from the
same two-pool test as in the
[true high-C4 extraction](https://github.com/Su-long-ai/math/blob/48b08a75d92dfddb53725ddeaffc78c6fcf1a57d/notes/support-high-marked-c4-holonomy-anti-concentration.md).

At weight \(w_x\) equal to the product of the two original
edge weights in the actual star, a box already has true
product weight \(w_xw_y\). Put \(W=\sum_x w_x\),
\(w_*=\max w_x\). The excluded genuine-root conflicts cost at
most \(M^{o(1)}w_*W\). The unmasked same-curve character matrix
is a row-column compression of the complete one, so its
original weighted sum is bounded by
\(O(p^{3/4}\sum_x w_x^2)\le O(p^{3/4} w_* W)\), even with
arbitrary separate endpoint rotations. Thus a diffuse true
roster with \(W/w_*\asymp p\) has normalized fixed-character
gain \(p^{-1/4+o(1)}\). This argument does **not** preserve an
extra arbitrary exact per-box mask.

There are only \(O(n)\) exceptional actual anchor pairs in (9)
on one old \(p,t\), and at most \(M^{o(1)}n^2\) boxes per fixed
pair, so that slope menu costs at most \(M^{o(1)}n^3\) boxes
there. At \(U>n^{7/4+\eta}\) this is negligible relative to
the already verified true high-C4 lower, *if* the claimed
same-curve concentrated population is separately supplied.
No such supplier follows from a character lower alone.

[Exact finite-field regression](https://github.com/Su-long-ai/math/blob/f3c87911f23195fb7bcc800a3c084fb4ded25b5b/experiments/check_support_b09_pure_rational_star_sections.js):
9611 pure Fermat section evaluations in nine inert fields,
1944 degree-one signed collisions and 1224 direct
dual-number Laurent checks for the leading parallel obstruction.
These are finite-field section models, not invented exact
integer high-C4 families.
