# The theta Gauss receiver for a Galois-stable triple at a true nodal pure secant point

This complements the [all-height stable pair receiver](support-pure-secant-galois-two-orbit-receiver.md) for the actual pure cubic \(F(x)=\sum_{i=1}^4x_i^3\) in signed coordinates. Let \(c\ne0\), and consider the **true** third projective point \(p\) on the secant of two genuine four-root vertices \(x,y\) of \(X_c:F(Z)=cT^3\). Assume that the quadratic tangent-direction conic at \(p\) is smooth and its six intersections with the cubic direction equation are distinct. If those six lines contain a Galois-stable set of three, this entire original-octet family has size \(Ln^5\), where \(L=M^{o(1)}\). The hypotheses on the direction scheme are explicit; in particular a generic \(3+3\) orbit type is covered. This does not yet cover the remaining irreducible six-orbit or the singular-direction branch with exactly one zero projective coordinate.

## 1. The selected triple gives an actual point of the fixed theta Gauss map

Work geometrically first on the tangent cubic surface \(Y_p=T_pX_c\cap X_c\). With \(p\) as projection centre its equation in the tangent hyperplane is
\[
                        s Q(z)+C(z)=0 ,
\]
where \(Q\) is the smooth tangent-direction conic and the cubic \(C\) meets it transversely at six distinct points. The projection from \(p\) is resolved by blowing up these six points on the projective direction plane: the inverse map is \([z]\mapsto[-C(z):z Q(z)]\), given by the class \(3h-\sum e_i\). The exceptional curves \(e_i\) map to the actual six lines \(L_i\) through \(p\); the proper transform \(2h-\sum e_i\) of the direction conic is contracted to \(p\). The proper transform \(h-e_i-e_j\) of the line joining two distinct base points gives a residual line \(R_{ij}\) in \(Y_p\). There cannot be a third base point on such a line because the conic is smooth. The residual line misses \(p\) (its intersection number with the contracted conic is zero), and it is skew to \(L_k\) for any other index \(k\), since their projections lie on the join and its excluded third point, respectively.

Suppose the stable triple is \(L_1,L_2,L_3\). As an actual divisor class on the resolving surface,
\[
 (e_1+e_2+e_3)-(3h-\textstyle\sum e_i)+2(2h-\textstyle\sum e_i)
                          =h-e_4-e_5-e_6 .
\]
Pushing into the threefold, the contracted conic term vanishes as a one-cycle. The middle hyperplane class pushes to the complete intersection \(H^2\). Thus in the Chow group of the threefold
\[
                   [L_1+L_2+L_3-H^2]=[R_{45}-L_6].
\]
This is the actual rational-equivalence calculation, not an assumption that the triple is coplanar or individually rational.

Pass over the cube-twist field \(K=\mathbb Q(\zeta_3,\sqrt[3]c)\) to the fixed Fermat threefold \(X\) and its fixed Albanese/intermediate Jacobian \(B\). Choose the rational origin line for the Fano embedding as the line cut triply by the plane \(Z_1+Z_2=Z_3+Z_4=0\) (the Fermat cubic restricts there to \(Z_5^3\)); thus its triple is precisely \(H^2\) as a cycle class. The selected stable triple now gives a point \(b\in B(K)\), not merely an arithmetic point over a varying line field. By the displayed cycle relation it is the difference point \(AJ(R_{45}-L_6)\) of two skew lines on \(X\).

The [Clemens–Griffiths theorem](https://mathweb.ucsd.edu/~eizadi/207A-2016/ClemensGriffiths.pdf#page=68) identifies the difference image \(S-S\) with the theta divisor \(\Theta\), and Thm. 12.37 and §13 identify its Gauss tangent at a smooth skew-line difference with the hyperplane spanned by the two lines. The [Mumford–Beauville unique singularity theorem](https://arxiv.org/pdf/math/0307015#page=1) ensures smoothness here: this theta divisor has only its singular origin, and the Fano Albanese embedding makes the difference of two distinct lines nonzero. Thus \(b\in\Theta_{\rm sm}(K)\) and
\[
                             \gamma_\Theta(b)=T_p X .
\]
The hyperplane on the right is \(T_pX\) itself because both skew lines lie in it and already span a projective three-space. The identification of \(\mathbf P(T_0B)\) with the original fixed projective four-space is that of the tangent bundle theorem. All degree assertions below are invariant under the fixed-linear-degree cube-twist transformation back to \(X_c\).

## 2. Mordell–Lang values give only a subpower union of actual third-point curves

The [pure Fano rank calculation](all-parabolic-fibres-via-fano-and-quartic-height.md#1-at-most-subpower-many-rational-lines-outside-the-eckardt-families) gives \(\operatorname{rank}B(K)=O(1+\omega(c))\); use the cube-free part of \(c\) if needed. Applying [Gao–Ge–Kühne, Theorem 1.1′](https://arxiv.org/html/2105.15085v4) to the fixed \(\Theta\subset B\) covers \(\Theta(K)\) by at most \(L\) abelian cosets contained in \(\Theta\). Enlarge each to a maximal coset of \(\Theta\) (dimensions strictly increase until maximal). [Bogomolov's original maximal-coset degree theorem](https://www.mathnet.ru/links/667ca324c022d9b67a361b3e407a8497/im1843_eng.pdf#page=4) uniformly bounds their degrees in a fixed polarization, since both \(B,\Theta\) are fixed. This avoids incorrectly assuming a degree bound on arbitrary subcosets of a fixed higher-dimensional one.

For any one such coset the corresponding actual \(p\)'s lie on a bounded-degree set of dimension at most one:

* A point coset gives one Gauss hyperplane and finitely many \(p\)'s. The pure polar map \(p\mapsto T_p X\) is finite, since its projective coordinates are the five coordinate squares up to nonzero factors.
* An elliptic coset has bounded degree by the maximal-coset theorem, so its image under the fixed rational theta Gauss map has bounded degree and dimension at most one (take closure where necessary). Its inverse under the finite polar map is again a bounded-degree set of dimension at most one.
* On a coset of dimension at least two, all smooth theta tangent projective hyperplanes contain one fixed projective line \(\ell\), from the common translated tangent directions to the coset. The plane of hyperplanes containing \(\ell\) is not contained in the dual \(X^\vee\). Indeed Bertini gives a smooth generic section away from the base \(\ell\cap X\); if \(\ell\) is not contained in \(X\), there are only finitely many exceptional tangent hyperplanes at base points, and if \(\ell\subset X\), the tangent hyperplanes along it form at most a curve in that plane. Hence the dual intersection has dimension at most one, and the polar inverse has bounded degree. Directly it is cut out by the two quadrics expressing that the diagonal polar vector vanishes on the two fixed line generators.

This makes a union of \(L\) bounded-degree curves or points containing the actual third secant points at each \(c\), with no arithmetic field list and no degree bound on an arbitrarily chosen representative line. The [fixed bounded-degree third-point receiver](support-pure-secant-galois-two-orbit-receiver.md#1-a-fixed-bounded-degree-curve-of-third-points-costs-only-one-raw-slot) now pays \(Ln\) partners per actual fixed original vertex, and sums \(Ln q_c\) over true \(c\)'s to \(Ln^5\).

## Boundary

When a projective coordinate of \(p\) is zero, the diagonal second fundamental form can degenerate. At the rank-two tangent-direction conic, the two triples may each be coplanar, making their cycle class precisely \(H^2\) and the displayed difference point the *singular* theta origin. The theta Gauss receiver above is not asserted there. If at least two homogeneous coordinates vanish, the third point already lies in a fixed bounded-degree curve (a codimension-two coordinate section), so that separate part is directly fifth-scale. The case of exactly one zero coordinate, repeated directions inside a nonordinary tangent surface, and the general irreducible six-orbit are not covered by this note.
