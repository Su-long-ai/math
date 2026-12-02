# A moving singular switch: three safe anchors and an unconditional incidence saving

**Proved sector, not the unrestricted eighth.** Use the notation, exact-level conditions, prime \(p>3,\ p\nmid a\), critical-height occupancy \(B=1+M/p\), and depressed residues of [the two-switch note](support-two-switch-conic.md). Lower-case roots in the computations below denote the translated root residues. The physical integer roots are never assumed to form a Cartesian product after conditioning; a Cartesian product below is only an upper enlargement. Let \(\alpha=(x-y)/(z-w)\ne0,1\) mod \(p\); \(\alpha=1\) already costs \(O(M^\epsilon n B)\). Set \(K=c/a-b^2/(3a^2)\bmod p\). At the anchor \(w\) the conic is singular precisely when
\[
  3(\alpha^2+\alpha+1)w^2=(\alpha^3-4)K.                       \tag{1}
\]
For \(z\) the same test uses \(\alpha\) (reverse both chords); for \(x,y\) it uses \(\alpha^{-1}\) (interchange the chords). The level then changes sign if needed, not size. Below all \(\alpha\)'s vary freely unless expressly stated otherwise.

## Two singular anchors in the same physical record

For nonzero \(K\), at each \(w\) there are at most three candidate \(\alpha\) since (1) is cubic with nonzero leading coefficient. No solution has \(\alpha^2+\alpha+1=0\): then \(\alpha^3=1\) and the right side is \(-3K\ne0\). The same applies to \(\alpha^{-1}\). Pin the first singular true endpoint (at most \(n\) possibilities), then \(\alpha\) (at most three), then any other designated singular endpoint (at most two residues by (1), thus \(O(B)\) actual choices). Pinning these two physical endpoints fixes the complementary pair's exact signed score. For a nonzero difference, or a nonzero depressed sum, this is divisor-many. If the complementary score is zero, the opposite signed pair has a prescribed *nonzero* score because \(t\ne0\); this costs \(M^{o(1)}\) for that pair and \(O(n)\) for the zero pair. Thus outside \(O(M^\epsilon nB)\) records **at most one of all four anchors is singular**. For \(K=0\), the primitive cube-root classes are already paid in their entirety by the previous note; otherwise a singular anchor must have residue zero and even the one-singular-anchor class costs \(O(M^\epsilon nB)\), by choosing that root, the other endpoint of its chord, and the complementary nonzero difference.

In particular, allow each of the four physical anchors its own list of items consisting of a *specified* \(\alpha\) (or the reciprocal after interchange) and a bounded-degree rational prediction of the opposite position as a function of the physical radius, with coefficients depending arbitrarily on that anchor, \(p,t,A\). They may vary between items and roots; \(\alpha\) itself is fixed inside an item. Count records matched by lists from at least **two different slots**. Outside the paid set at least one matched anchor is nonsingular. Applying the nonsquare calculation (3) in the previous note at that anchor and summing gives \(O_{D,P,\epsilon}(M^\epsilon B(n+\sum_{\text{slots},v}J_v))\). Lists from one singular slot alone are not covered by this argument. The parameter curve (1), when \(K\ne0\), has a genus-two smooth projective model: the quadratic extension in the \(\alpha\)-coordinate branches at the three simple roots of \(\alpha^3-4\), the two simple roots of \(\alpha^2+\alpha+1\), and infinity. This classification by itself says nothing about the count from a sparse set of anchors.

## A subquadratic upper bound for **all** moving singular records

Suppose that \(K\ne0\bmod p\), \(n^3\ll p^2\). For the union of the one-singular-anchor classes over all \(\alpha\), even **without** a prediction list or a second singular mark, the actual record count satisfies
\[
                    O_{P,\epsilon}(M^\epsilon B^2 n^{15/8}).
\]
At \(M,p=n^{2+o(1)}\) this is a fixed power better than \(n^2\), but it is still larger than the superlinear threshold required to solve the main problem. A fixed choice of anchor \(w\) as a slot suffices, by orientation symmetry.

For each true \(w\) the at most three \(\alpha\)'s of (1) yield singular conics (3) of the preceding note. A pair of conjugate lines not defined over \(\mathbb F_p\) has at most one rational intersection, costing \(O(M^\epsilon nB)\) overall by pinning \(w,z\) (at most \(B\) choices of \(z\) for a fixed radius). A double line for \(K\ne0,\alpha\ne1\) would make all three coefficients of the quadratic on the right of (3) vanish, which is impossible. Any remaining component is a genuine affine line over the prime field, not vertical in \(r=z-w\) because the \(y^2\) coefficient is nonzero. Put
\[
 x=\gamma r+\eta,\qquad y=\mu r+\eta,\qquad z=r+h,\quad w=h.
\]
The identity of cubic scores on the entire line (or comparing cubic coefficients) gives
\[
 \gamma-\mu=\alpha,\quad \gamma^3-\mu^3=1,\quad
 h=(\gamma^2-\mu^2)\eta,\qquad 3\alpha^2\gamma\mu\eta^2=(\alpha-1)K.     \tag{2}
\]
In particular \(\gamma\mu\ne0\). As a map between two actual endpoint residues the line is \(y=\mu z+b_0\), with \(b_0=\alpha\gamma^2\eta\) (use \(1-\mu(\gamma^2-\mu^2)=\alpha\gamma^2\)). Thus
\[
 3\mu b_0^2=K(1+\mu^3)(\gamma-\mu-1),\qquad \gamma^3=1+\mu^3.            \tag{3}
\]
The set \(\mathcal H\) of such affine maps coming from the physical anchors has \(O(n)\) members. Each map determines at most three residues \(\gamma\); each one pins \(\alpha,\eta,h\). On every map incidence \((z,y)\) in the residue image of \(A\) squared, there are \(O(B^2)\) choices of the actual \(w,z\), and then the nonzero exact complementary score fixes \(x,y\) up to divisor multiplicity. It suffices to bound the number \(I\) of unweighted incidences in that square.

### Bounded-overlap geometry of the maps

In the affine map coordinates \(u=\mu,v=b_0\), the maps lie on the plane curve
\[
  [K(1+u^3)(u+1)+3u v^2]^3=K^3(1+u^3)^4.                              \tag{4}
\]
Use its geometric reduced components; its degree is at most 12. Fixed \(u\)'s, arising from any vertical component, give only boundedly many actual maps by (2)–(3): \(\gamma\) has at most three choices and \(\eta\) at most two. Remove these boundedly many maps at cost \(O(n)\) incidences. There are **no nonvertical line components**: substituting \(v=b+cu\) in (4) would express a cube root of \(1+u^3\) as a rational function of \(u\), contrary to any one of its simple roots. Thus the other components are nonlinear.

Regard \((u,v)\) as the invertible affine map \(z\mapsto uz+v\). For any two nonlinear components \(C,D\) of bounded degree \(d_0\) and \(p>d_0\), only \(O_{d_0}(1)\) right translations \(g\in\mathrm{Aff}_1(\mathbb F_p)\) satisfy \(C g=D\). Indeed inversion in this group is the projective linear change \([u:v:1]\mapsto[1:-v:u]\) on its plane compactification. This converts right translations to left translations and preserves geometric degree and nonlinearity. A left translation is \((u,v)\mapsto(su,sv+t)\). A nonlinear irreducible plane curve of degree \(<p\) cannot be invariant under a nonzero vertical translation: a finite generic vertical fibre of size at most the degree would have to contain an orbit of length \(p\). Therefore the finite rational stabilizer injects into \(\mathbb F_p^\times\), hence is cyclic. A generator of order \(m>1\) is conjugate by a vertical translation to multiplication of both variables by \(s\) of order \(m\). If \(m>d_0\), different homogeneous degrees of an irreducible defining polynomial have distinct weights. Invariance would force the translated equation to be homogeneous, contrary to geometric nonlinearity in two variables. A stabilizer therefore has size at most \(d_0\); a nonempty transporter is a coset of one. Primes below this fixed bound are immaterial in the asymptotic regime, and contribute only a change of constant under \(n^3\ll p^2\).

It follows by Bézout that the multiplicity of any given relative map \(g=\ell^{-1}\ell'\), \(\ell,\ell'\in\mathcal H\), is \(O(1)\), except on a bounded set of \(g\)'s where it can be \(O(n)\). In fact \(\ell\) and \(\ell g\) on the dual curve give intersections of \(C\) and \(Dg^{-1}\). All degrees and numbers of components here are absolute. This is an actual curve constraint on the maps and does not follow from distinct slopes alone.

### Incidences at the physical critical scale

Let \(U\) be the translated residue image of \(A\), \(|U|\le n\). By Cauchy on the common image endpoint,
\[
  I^2 \le |U|\sum_{\ell,\ell'\in\mathcal H}|U\cap \ell^{-1}\ell'(U)|.
\]
Each exceptional relative map contributes at most \(O(n^2)\) including its multiplicity. The remaining distinct relative maps are \(O(n^2)\) lines of bounded multiplicity. Apply [Stevens–de Zeeuw, Theorem 4](https://arxiv.org/pdf/1609.06284) to \(U\times U\) and these lines. If their number is below \(|U|\), the trivial incidence bound is \(O(n^2)\); otherwise \(|U|^3\le|\mathcal L|^3\), and \(|U|\,|\mathcal L|\ll n^3\ll p^2\), as required. The bound is
\(O(|U|^{5/4}|\mathcal L|^{3/4}+|\mathcal L|)=O(n^{11/4})\). This proves \(I\ll n^{15/8}\). The primary theorem alone with just the original \(O(n)\) lines would not have given this power deficit; it matters that the true lines have the new bounded relative-overlap property. [Exact finite regression](../experiments/support_moving_singular_checks.js) is supplementary only.

**Remaining.** The double-singular branch is at the right scale; allowing a single unpredicted singular anchor leaves the \(15/8\) exponent for \(K\ne0\), and the whole generic none-singular branch still requires an upper or a signed estimate. A useful successor is to exploit the unused second output \(x=\gamma z+\alpha\mu^2\eta\) together with the same \(r\) and exact \(t/p\), rather than reapplying a single two-dimensional line incidence bound.
