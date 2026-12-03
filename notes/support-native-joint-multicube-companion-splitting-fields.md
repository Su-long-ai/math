# Genuine relative one-port inversion and translated companion splitting fields

Status: exact rational rank theorem for the live two-center one-port labels, and independent cubic companion splitting fields / a uniform complete-field conditional density bound. Uses the original native modulus in the joint cube; no new Fourier projector or characteristic-zero lift is asserted. The unrestricted scalar theorem remains open.

Use \(P(T)=T^3+\kappa T\), \(Q(x,y)=x^2+xy+y^2+\kappa\); exclude characteristic 2 and 3 and primes of the fixed cubic normalization. The labels are literally [C01's fixed-target relative-map formulas, §1](../checkpoints/c01-fixed-target-relative-pair-rank.md#1-exact-one-port-functions), but the **center** chords below are fixed and the target active endpoints move. Let \(c_i=(u_i,u_i-j_i)\) be the two genuine source chords in one relative label. On the clean role chart the source gaps and cofactors are nonzero, the two actual chosen source first scores \(P(u_i)\) are different, and no source chord is a sign-reflection of the other. The transformed signed raw mask also gives \(2u_i-j_i\ne0\). In a cubic already presented in depressed variables these are the ordinary native masks; for general integral coordinates these sign conditions are for the transformed roots, and can be added at the initial prime bank as in the [eight-divisor source audit](support-native-eight-divisor-private-prime-support.md#strengthening-on-the-initial-native-p-row-when-the-transformed-signed-mask-is-supplied), not imposed on a selected book without a supplier.

## 1. Generic finiteness for every such source pair

Write the active target as \(d=(z,z-r)\). Put \(v=u-j\) for a source, \(H_u(z)=P(z)-P(u)\), \(Q_c=Q(u,v)\), and
\[
 \begin{split}
 M_c(z,r)&=(z-u)Q(z-r,v)-(z-r-v)Q(z,u),\\
 L_c(z,r)&=jQ(z,z-r)-rQ_c .
 \end{split}
\]
The one-port quotient from the cited formulas is
\[
 \theta_c(z,r)=\frac{L_c(z,r)H_u(z)}{jQ_c M_c(z,r)}.
 \tag{1}
\]
Here \(M_c\) has \(z\)-degree at most 2, with quadratic coefficient \(-2j-r\). If \(r=-2j\), then its coefficient of \(z\) is \(-3j(2u-j)\), which is nonzero on this source mask. Thus \(M_c(z,r_0)\) is not the zero polynomial for any prescribed target gap \(r_0\). At \(r=j\) the factors cancel to the exact restriction
\[
 \theta_c(z,j)=-\,\frac{H_u(z)}{jQ_c}.
 \tag{2}
\]

Now restrict to the target line \(r=j_0\). If \(j_1\ne j_0\), (1) for \(c_1\) cannot be a constant multiple of \(H_{u_0}\): its numerator contains the cubic \(H_{u_1}\), coprime to \(H_{u_0}\) because \(P(u_1)\ne P(u_0)\), and a polynomial of degree at most 2 cannot cancel the cubic factor. The leading \(z^2\) coefficient \(3j_1\) of \(L_{c_1}\) is nonzero, so this argument is on a genuine nonzero restriction. Consequently the relative multiplicative label \(\theta_{c_0}/\theta_{c_1}\) has a finite nonzero, nonconstant rational residue along the target line \(r=j_0\). Relative additive \(\zeta\) has a genuine simple pole there: only \(\zeta(c_0,d)\) has its denominator \(j_0-r\), and its residue is nonzero since \(P(z)-P(z-j_0)\) is nonconstant.

If \(j_1=j_0=j\), (2) makes the multiplicative residue a constant times \(H_{u_0}/H_{u_1}\), again nonconstant. The relative additive function is a constant sign times \(r(G(c_0)-G(c_1))/(j-r)\). Equal source differences \(G(c_0)=G(c_1)\) at the same nonzero gap would force equal midpoint squares, and hence identical or sign-reflected source chords. These are ruled out by the same physical mask. The additive pole is therefore genuine in this case as well.

A rational function with a pole along this divisor and a second function with a nonconstant residue there are algebraically independent: each nonzero coefficient polynomial in the second has valuation zero along the divisor, so the term of highest degree in the first is the unique term of lowest valuation. Thus the physical relative map
\[
 (z,w)\dashrightarrow G_q,\quad
 (z,w)\longmapsto
 \bigl(\zeta(c_0,d)-\zeta(c_1,d),\,\theta_{c_0}(d)/\theta_{c_1}(d)\bigr)
\]
is dominant and generically finite, uniformly bounded degree on a live open chart. Orientation sign changes merely invert or negate output coordinates. This uses no genericity assumption on the source beyond the indicated real masks.

## 2. All shifted companion cubics with distinct arguments are independent

Here is a useful separate field fact. Let \(k\) be algebraically closed of characteristic \(0\) or a prime \(q>3\); let \(a_1,\ldots,a_m\in k\) be distinct, and \(m<q\) in positive characteristic.

If \(\kappa\ne0\), the splitting fields over \(k(S)\) of
\[
 T^3+\kappa T=S-a_i
\]
are linearly disjoint with group \(S_3^m\). Irreducibility of each cubic follows from \([k(T):k(P(T))]=3\). Its discriminant has two simple finite zeros at \(a_i\pm b\), where \(b^2=-4\kappa^3/27\ne0\); hence each splitting group is \(S_3\). To see that their discriminant squareclasses are independent, regard each finite zero pair as an edge under translation by \(2b\). The edges lie in disjoint infinite paths in characteristic zero or disjoint \(q\)-cycles in characteristic \(q\). Distinct \(a_i\) give distinct edges, and selecting fewer than \(q\) edges in positive characteristic leaves a forest. Any nonempty subset of edges has some odd-degree vertex, so the product of those discriminants has an odd finite valuation. This proves squareclass independence, even if finite branch places of different cubics overlap.

Inductively the preceding splitting fields have direct-product Galois group. A nontrivial intersection with the next \(S_3\) splitting field is normal and would contain its unique quadratic subfield. All quadratic subfields of the preceding direct product correspond to products of its sign characters, contrary to the discriminant squareclass independence. Thus each intersection is trivial. If the \(a_i\) lie in \(\mathbf F_q\), the same arithmetic splitting field over \(\mathbf F_q(S)\) has maximal possible degree \(6^m\) already geometrically, hence it is regular and has this same product group. No condition \(q\equiv1\bmod 3\) is needed in the nonpure case.

If \(\kappa=0\), geometric independence is the Kummer valuation at the distinct linear factors \(S-a_i\), with group \(C_3^m\). The arithmetic extension is likewise regular over \(\mathbf F_q(S)\) if \(q\equiv1\bmod3\). For \(q\equiv2\bmod3\) each specialized pure cubic has a unique \(\mathbf F_q\)-root; geometrical independence does *not* reduce that complete-field image.

## 3. Application to original joint cube directions

Take the actual locked joint cube from [the multicube supply](support-native-multicube-two-center-divisor-supply.md), keeping either the original phase-direction genericity alternative or its explicit flat-code alternative. Let its \(m\) physical positions have fixed exact score offsets \(c_i\) and fixed phase translates \(B_i\) of the **same** variable absolute one-port label \(\ell\); the last actual shift changes the relative center as recorded in that construction. For each position, generic finite inversion in §1 gives finitely many possible active branches \((z_i,w_i)\) over the absolute label function field. Adjoin them for all positions to one finite field \(L\) over that function field. The original companion equations are
\[
 P(X_i)=S+c_i-P(z_i),\qquad
 P(Y_i)=S+c_i-h-P(w_i).
 \tag{3}
\]
On the native field \(h\equiv0\bmod q\); retaining \(h\) in the formulas distinguishes the two original binary pairs. Their arguments in the \(S\)-line are of the form \(P(z_i)-c_i\) and \(P(w_i)+h-c_i\).

For two different positions, equality of any two such shifts cannot hold in the generic joint shift function field: the difference contains a nonzero linear combination of the free score-direction variables, independent of the active branches, which use only the phase-direction parameters and the absolute label. The coefficient of some score direction is \(+1\) or \(-1\) since cube positions differ. This also handles every possible active algebraic branch above the same phase data. Taking a product/norm over the finitely many branch possibilities, clearing denominators, and choosing a nonzero coefficient in the remaining absolute label variables gives a nonzero bounded-degree bad polynomial in the actual projected directions. The genericity result in the multicube supply allows its deletion unless we are in its explicit flat-code alternative. Within one selected branch at one position, equality of the two shifts is impossible in its function field because \(z_i,w_i\) are algebraically independent; their field is a finite covering field of the two absolute label coordinates. Thus, over an algebraic closure of the **active** label-function constants, the \(2m\) actual companion equations have full product splitting degree \(6^{2m}\) in the nonpure case, or \(3^{2m}\) for pure cubics. The root-choice extension itself has degree \(3^{2m}\). This computation is in the actual native characteristic, or in characteristic zero only on a separately supplied characteristic-zero version of the very same equations. The modular phase has not become an exact rational identity.

## 4. A complete-field localized numerical bound and its limitation

Fix one \(\ell\in G_q(\mathbf F_q)\) outside the bounded-degree exceptional loci of the active inversions and of cross-position shift coincidences after §3. Let \(D_0\) be a uniform bound on the number of active branches per position. If some position has no \(\mathbf F_q\)-rational active branch, there are no allowable base scores. Otherwise collect, for each position \(i\), the \(r_i\) **distinct** shifts \(a=P(z_i)-c_i\) of the upper companion along its actual possible rational active branches; \(1\le r_i\le D_0\). Cross-position collections have no common member. It is necessary for realizability that at least one upper companion at every position have a rational root; imposing the lower companions would only decrease the count.

The shifted cubics over this fixed \(\ell\) satisfy §2 with \(\sum_i r_i\le mD_0<q\). Under uniform elements of their independent regular product group, the probability that every position passes the necessary upper-root test is
\[
 \prod_{i=1}^m(1-\kappa_0^{r_i})
 \le (1-\kappa_0^{D_0})^m,
 \qquad
 \kappa_0=\begin{cases}
 1/3,&\kappa\ne0,\\
 2/3,&\kappa=0,\ q\equiv1\bmod3.
 \end{cases}
\]
Indeed the no-root elements are the two 3-cycles in \(S_3\), or the two nonidentity elements in \(C_3\). Curve Chebotarev with its usual square-root error, e.g. [Ferraguti–Micheli, Theorem 2.2](https://pure.mpg.de/rest/items/item_3239927_1/component/file_3239928/content?download=true#page=5), gives
\[
 \#\{S\in\mathbf F_q:\text{all positions satisfy the upper test}\}
 \le q(1-\kappa_0^{D_0})^m+O(C^{m}\sqrt q),
\]
with \(C\) depending only on the bounded active map degree. The bound follows since the degree is at most \(6^{mD_0}\), the ramification is tame and supported on at most \(2mD_0+1\) points, and Riemann–Hurwitz bounds the genus by \(O(mD_0\,6^{mD_0})\). Excluded ramified finite scores can be charged \(O(mD_0)\).

This is a **complete score-line** bound at a fixed absolute label. It does not bound an arbitrary polynomially small set of actual strip columns after allowing the absolute label to vary. Nor does the fixed-dimension cube supply by itself justify \(m\gg\log q\). The remaining arithmetic interface is to use the exact score-lift and original prime weights on that small actual carrier, rather than replace it by the complete field.
