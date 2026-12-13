# Two doubled ninth heads cannot survive in class six

**Payment for a supplied geometric stratum, not a scalar-moment bound.**
Use the fixed Fermat coordinate curves \(E_i=\{X_i=t=0\}\cap X_H\) of the smooth four-score cubic threefold and the moved and fixed head degrees in [the bounded-head reduction](original-bounded-four-head-surface-divisor.md). Assume the class of the supplied surface \(W_H\) is six, every raw coordinate pair is algebraically independent, and exactly two heads \(i,j\) are doubled ninths. Assume the remaining head movable classes are at most four as in the enlarged degree-nine reduction. Then this stratum is eliminated at critical height on the true rich stock. We use the existing quadratic-base arithmetic to discard a genus-zero Stein base at a doubled ninth head; only the two positive-genus bases are used below. The other mixed or unmixed class-six strata are not addressed here.

Let the remaining raw positions be \(k,l\). The fixed orders \(v_i,v_j\) are zero and \(v_k,v_l\ge2\), with total at most six. At each doubled ninth head the first head-normal boundary pencil has no dependence on the head value (\(v_i=0\)). Its product of boundary sections is fixed; for a fixed nonzero section there are only finitely many possible divisor splits. Thus on the connected quadratic base the boundary section is constant projectively, and both conjugate components have the **same** normalized cubic boundary. Their nonzero product gives the boundary \(P_6|_{E_i}\), which is consequently a square up to scalar. The same applies at \(j\).

## 1. The fixed footprints other than \((2,2)\)

The only possibilities for \((v_k,v_l)\), after permuting the two positions, are \((2,2),(2,3),(2,4),(3,3)\).

* In \((3,3)\) the leading degree-six section is proportional to \(X_k^3X_l^3\). Its restriction to \(E_i\) has odd multiplicity at each of two disjoint coordinate-zero triples, contradicting the square boundary.
* In \((2,3)\) write the leading section as \(X_k^2 X_l^3 D_1\) with \(D_1\) linear. On \(E_i\), \(D_1\) must vanish at all three \(X_l=0\) points to repair the odd multiplicities. A linear form with that property is proportional to \(X_l\) on this plane; the same holds on \(E_j\). Hence \(D_1\) is proportional to \(X_l\) globally. This yields the same leading section as \((2,4)\).
* For \((2,4)\), and therefore also the surviving \((2,3)\) shape, the leading section is proportional to \(X_k^2X_l^4\). On the normalized connected ninth curve at head \(i\), the cubic boundary section is proportional to \(X_kX_l^2\), so the numerator \(X_j\) does not vanish at any infinity point: the three coordinate-zero triples on \(E_i\) are disjoint. Thus the degree of the pole divisor of \(x_j=X_j/t\) is the full degree nine of the curve, counting actual local multiplicities without a transversality assumption. This is impossible since \(x_j\) factors through the degree-two Stein cover at \(j\), and that map from the connected ninth curve is nonconstant by raw pair independence.

It remains to exclude \((2,2)\).

## 2. Both leading norm branches have the two common coordinate factors

In this case write
\[
                  P_6=X_k^2X_l^2 D_2
\]
on the integral Fermat surface at infinity, with \(D_2\) quadratic. At head \(i\), the common cubic boundary section on \(E_i\) is \(X_kX_l D_i\), up to scalar, with \(D_i\) a linear section. Indeed the boundary is a square root of \(P_6|_{E_i}\); its divisor contains the three \(X_k\)-zero points and the three \(X_l\)-zero points, so the quotient by \(X_kX_l\) is regular as a degree-one section. A linear section on this plane Fermat cubic is the restriction of a linear form. If \(D_i\) were proportional to \(X_k\) or \(X_l\), the odd full pole-degree contradiction for \(x_j\) in §1 would apply again.

For this stationary head the norm scalar is constant, so absorb it equally into the two factors and write
\[
           P=Q_i^+Q_i^-=G_i^2-\Delta_i(x_i)L_i^2 ,
\]
where \(Q_i^\pm=G_i\pm\sqrt{\Delta_i(x_i)}L_i\). The finite pure-cube valuation argument in [the invariant boundary proof](original-d8-invariant-elliptic-two-clean-heads.md) gives polynomial coefficients for \(G_i,L_i\), as the common nonzero constant boundary fixes the normalization and the norm scalar has no root. The polynomial \(\Delta_i\) is square-free and defines the geometric quadratic Stein extension. It has degree at least three by positive genus. The anti-invariant column \(L_i\ne0\) or the two normalized connected components would coincide.

At infinity set \(Y=x_i\widetilde Y\) in the pure-cube gauge. Each factor grows at least as degree three from its nonzero cubic boundary; norm growth is at most six, with multiplicative minimum-coefficient valuation because the reduced scaled cubic \(1+\sum\widetilde Y^3\) is integral. So both grow exactly as degree three, with nonzero leading cubic sections \(U_i^+,U_i^-\) on the Fermat surface and product \(P_6\). This works in Laurent series in \(1/x_i\) or its square root, according to whether the quadratic base is unramified or ramified at infinity. Each leading section has the same restriction \(X_kX_lD_i\) on \(E_i\) after the normalization.

At a point of \(E_i\cap E_k\) with \(D_i\ne0\), the other coordinate \(X_l\) is nonzero and \(D_2\) is a unit, by the common boundary-square identity. Such a point exists since \(D_i\) is not the line \(X_k=0\). Thus locally \(P_6\) is a unit times \(X_k^2\). Both \(U_i^\pm|_{E_i}\) have a simple zero at this point; the coordinate triple is reduced. In the regular local ring of the Fermat surface this forces each \(U_i^\pm\) to contain the divisor \(E_k\) with order one. The identical check at a point of \(E_i\cap E_l\) with \(D_i\ne0\) gives \(E_l\) as well. Consequently \(U_i^\pm/(X_kX_l)\) are regular degree-one sections on the Fermat surface.

The anti-invariant contribution cannot reach degree three. If \(\deg\Delta_i\) is odd, its growth is half-integral already, so it cannot equal three. Otherwise, to reach degree three its homogeneous leading difference \(U_i^+-U_i^-\) must contain \(X_i^m\), \(m=\deg\Delta_i/2\ge2\). Dividing by \(X_kX_l\), which has no \(E_i\) component, would make the difference of the two degree-one sections vanish along \(2E_i\). This is impossible for a nonzero section of degree one (compare hyperplane degrees); and the leading difference would have been nonzero in the pure-cube gauge. Thus the two leading branches agree and \(P_6=G_{i,3}^2\), with \(G_{i,3}\) containing \(X_kX_l\). All this reasoning also applies at the other doubled head \(j\).

## 3. The lower anti-invariant term gives the contradiction

Set \(A_i=\Delta_i(x_i)L_i^2\). It has growth degree at most five by the strict previous bound. In the degree-five identity
\[
                     P_5=2G_{i,3}G_{i,2}-A_{i,5}
\]
on the Fermat surface, there is no deformation term: the ambient homogeneous score has no term linear in \(t\). Both \(P_5\) and \(G_{i,3}\) vanish on \(E_k,E_l\), the former by the fixed order two in the ideals \((X_k,t),(X_l,t)\). So \(A_{i,5}\) vanishes on both. If its degree were five, either \(\deg\Delta_i=5\) with \(L_i\) constant, in which case its leading term is a nonzero multiple of \(X_i^5\), or \(\deg\Delta_i=3\) with \(L_i\) linear, in which case its leading term is a multiple of \(X_i^3 L_{i,1}^2\). The first cannot vanish on \(E_k\). The second would force the nonzero linear form \(L_{i,1}\) to vanish on both \(E_k,E_l\), also impossible. Therefore \(\deg A_i\le4\). Because \(\deg\Delta_i\ge3\) and \(L_i\ne0\), \(L_i\) is a nonzero constant and \(\deg\Delta_i\) is three or four.

Choose the signs of \(G_i,G_j\) so that their common leading cubic square root of \(P_6\) agrees. Subtract the two norm identities, now on the affine threefold:
\[
              (G_i+G_j)(G_i-G_j)=A_i-A_j .
\]
The leading form of the first factor includes \(X_kX_l\). The top of the right side is either a nonzero pure power of a single one of \(X_i,X_j\), or a nonzero difference of their powers of the same degree three or four. None of these can vanish on \(E_k\), since \(X_i:X_j\) is nonconstant on that integral Fermat curve. In the integral graded Fermat ring this is incompatible with the factor \(X_kX_l\) on the left. This contradiction completes the exactly-two stratum.

These are geometric arguments on the same supplied surface and its true head pencils. They do not turn surface dispersion into a scalar count or a supplied low-degree relation; no experiments are required for the divisor comparison.
