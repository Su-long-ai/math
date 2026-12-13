# An alternate unit proof at exceptional order two with three doubled ninths

**A shorter alternate payment of one supplied surface stratum.** Keep the setup of [the independent sixth-stratum proof](https://github.com/Su-long-ai/math/blob/3ca1edc64949c3e6bc65fc087e32ae0e7c2fe330/notes/support-astra63-d6-three-doubled-ninth-heads.md). There are three doubled-ninth heads \(i,j,k\), one remaining coordinate \(J\), and the actual order of the leading section along \(E_J=\{J=t=0\}\) is **exactly two**. The linked proof already pays the other orders. Here
\[
                         P_6=J^2 R_4,\qquad R_4|_{E_J}\ne0.
\]
The purpose is to replace the case-by-case mixed rational-flex computation at order two by a uniform two-good-head lemma and the flex group law. As in the linked proof, genus-zero Stein bases at any doubled head are paid separately. This note does not supply a cut or prove a scalar bound.

All degree-leading comparisons are in the graded Fermat ring. At each doubled head the class-six fixed order is zero; the fixed boundary product forces constant and identical normalized boundary factors, as in the [exactly-two discussion](original-d6-exactly-two-double-ninths.md). Absorb the constant scalar and write \(P=G_i^2-\Delta_i L_i^2\), \(L_i\ne0\). Finite valuations give polynomial coefficients, and both normalized conjugate cubic factors grow exactly to degree three when the other coordinates are scaled by the raw head. The same reasoning applies at a ramified infinity, with half-integral growth. If the anti-invariant term reaches degree three, infinity is unramified and the two leading factors \(U_i^\pm\) have difference divisible by \(X_i^m\) with \(m=\deg\Delta_i/2\ge2\). Neither factor contains \(E_i\), by the nonzero common boundary.

## 1. When the leading section is not a square

Every doubled head then has its anti-invariant term reaching degree three. Call a head balanced if both \(U_i^\pm\) contain \(J\) (each order one), and unbalanced if their \(J\)-orders are zero and two. In the balanced case the quadratic quotients have a nonzero difference divisible by \(X_i^m\), hence the difference is a scalar multiple of \(X_i^2\) and
\[
                     R_4=T_i^2-c_i X_i^4,\qquad c_i\ne0
\]
with \(T_i\) a quadratic section. In the unbalanced case, the order-zero cubic restricted to \(E_J\) equals the restriction of the difference \(U_i^+-U_i^-\), so vanishes to order at least two at each of the three points \(E_i\cap E_J\). The product after removing \(J^2\) shows \(R_4|_{E_J}\) also has at least these three double zeros. The triples for distinct clean positions are disjoint. Since \(R_4|_{E_J}\) has degree twelve, there are at most two unbalanced heads.

### Binary-unit lemma for two balanced heads

Let \(i,j\) be balanced. Then
\[
        (T_i+T_j)(T_i-T_j)=c_i X_i^4-c_j X_j^4.
\]
Work over \(K=\mathbb C(X_i,X_j)\) on the affine cubic in the other coordinates
\[
                      u^3+v^3=C,\qquad C=-X_i^3-X_j^3\ne0 .
\]
Both factors are units on this affine curve. On its smooth projective closure, their divisors are supported at the three collinear flexes at infinity. Choose one flex as origin; the other two are \(P,-P\), with \(P\) of order three. Each of the two units and the inverse up to a field constant has a polynomial representative of degree at most two in \(u,v\). Hence all three orders of either unit lie between \(-2\) and \(2\). A principal divisor with these bounds has total degree zero and the orders at \(P,-P\) differ by a multiple of three. The nonzero possibilities are precisely permutations of \((2,-1,-1)\) and their negatives. A linear form \(u+\zeta v\), \(\zeta^3=1\), has one of these divisors (use the corresponding flex tangent), and its inverse up to \(C\) is \(u^2-\zeta uv+\zeta^2v^2\). Divisor matching therefore shows that, unless the units are \(K\)-constants, they are \(K\)-multiples of these two displayed forms.

In that nonconstant case, comparison of actual degree-two polynomials on the affine cubic is valid because no nonzero polynomial of degree at most two in \(u,v\) is in its ideal. Since both factors are homogeneous quadratics in the four coordinates, the multiplier of the linear unit is a homogeneous linear form in \(X_i,X_j\), and the multiplier of the quadratic unit is a nonzero constant. Their product would be \(C\) times a homogeneous linear form. The forbidden mixed \(X_iX_j^3,X_i^3X_j\) coefficients force that form zero, impossible. Thus both units are constant in \(u,v\), and \(R_4\) is a homogeneous binary form in \(X_i,X_j\).

If the third doubled head \(k\) were unbalanced, this binary form would vanish at the three points \(E_k\cap E_J\). On \(E_k\), the projection to \(X_i:X_j\) has ramification index three at each of those points, by \(J^3=-X_i^3-X_j^3\). Thus each multiplicity of this binary form there is divisible by three. But \(R_4|_{E_k}\) is a square, since the whole boundary is a square and the \(J^2\) factor can be removed. Hence each multiplicity would be at least six, exceeding degree twelve. It follows all three heads would be balanced. Applying the binary-unit lemma to \((i,j)\) and \((i,k)\) would make \(R_4\) depend only on \(X_i\). The two binary expressions agree as polynomials (the ambient Fermat relation is monic in the omitted coordinate \(J\)), so this is a pure fourth power up to scalar, contrary to the nonsquare case.

### One balanced head

There must therefore be exactly one balanced head \(i\) and two unbalanced heads \(j,k\). The latter exhaust the degree-twelve divisor on \(E_J\), giving
\[
                      R_4|_{E_J}=a X_j^2X_k^2,\qquad a\ne0.
\]
The two quadratic factors \(T_i\pm\sqrt{c_i}X_i^2\) restricted to \(E_J\) do not share any zero: their possible zeros lie in the \(X_j\)- or \(X_k\)-zero triple, where \(X_i\ne0\). Each factor therefore picks precisely three flexes from the union of those two triples, each with multiplicity two. On the elliptic curve, using a flex as origin, the chosen three are three-torsion and their sum has double zero in the group law (the divisor cut by a conic has class \(6O\)). Their sum is therefore zero and they are collinear. Any three collinear points from two coordinate triples must be one entire triple, since two points of one triple already fix its coordinate line. It follows the two quadratic sections are multiples of \(X_j^2,X_k^2\). Their difference cannot be proportional to \(X_i^2\): these three quadratic monomials are independent on the Fermat plane cubic. This excludes the nonsquare case.

## 2. When the leading section is a square

Here write \(P_6=J^2 Q^2\) with \(Q\) quadratic and with no \(E_J\) divisor. Suppose one of the doubled heads had anti-invariant leading growth three. Use the same balanced/unbalanced \(J\)-orders at that head.

In the balanced case the two quadratic quotients have product \(Q^2\) and difference a nonzero scalar multiple of \(X_i^2\). Their divisors have no common prime component: any such component would be \(E_i\), which neither quotient contains. Thus both have even divisors. The Picard group of the smooth Fermat cubic surface is torsion-free (the blow-up lattice); hence each half-divisor has class one hyperplane, and each quotient is a square of a linear section up to scalar. Their linear sum and difference would have product proportional to \(X_i^2\), forcing both to be proportional to \(X_i\), contrary to the nonzero boundaries.

In the unbalanced case the order-two branch is \(J^2\ell\), with \(\ell\) linear, and \(Q^2=\ell\,U_{\rm low}\). Every plane section of the smooth Fermat surface is reduced: a repeated curve component would make that plane tangent along the curve, contradicting the finiteness of the Gauss map, whose pullback of a hyperplane is the ample polar bundle \(\mathcal O(2)\). Therefore every component of the divisor of \(\ell\) appears in \(Q\), and \(Q=\ell q\) with \(q\) linear. The two cubic leading factors are \(J^2\ell,\ell q^2\). Their difference divisible by \(X_i^2\), and \(\ell\) not divisible by \(X_i\), forces \(q^2-J^2\) divisible by \(X_i^2\). A nonzero difference would require both linear factors \(q\pm J\) to be proportional to \(X_i\), which is impossible. Equality \(q=\pm J\) contradicts \(R_4|_{E_J}\ne0\). Thus no doubled head has anti-invariant leading growth three.

Choose the signs so all \(G_i\) have common top \(JQ\). Set \(A_i=\Delta_i L_i^2\). It has degree at most five, and the degree-five \(t\)-coefficient of \(P\) vanishes on \(E_J\) by the fixed order at least two. The other contribution to it is \(2G_{i,3}G_{i,2}\), which includes \(J\), with no deformation term because the ambient score has no \(t\)-linear coefficient. Thus if \(A_i\) has degree five, its leading form must be \(a_i X_i^3J^2\), with \(a_i\ne0\): the alternative pure \(X_i^5\) does not vanish on \(E_J\), and a linear square in the degree-three discriminant case must vanish on \(E_J\) as a multiple of \(J\).

Compare \((G_i+G_j)(G_i-G_j)=A_i-A_j\). If some \(A_i\) has degree five and another has smaller degree, the top comparison would force \(Q\) to divide \(X_i^3\) as a divisor on the Fermat surface, impossible since \(E_i\) is not a component of \(Q\). If all three have degree five, the same comparison forces the divisor of \(Q\) into both \(a_iX_i^3-a_jX_j^3\) and \(a_iX_i^3-a_kX_k^3\), after stripping \(J\) (which is not a component of \(Q\)). On any component of the divisor of \(Q\), none of \(X_i,X_j,X_k\) vanishes identically by the nonzero three clean boundaries. On its generic torus part those two differences fix the two independent cube ratios, and then the Fermat equation fixes the remaining cube ratio \(J^3/X_i^3\). This leaves only finitely many projective points, not a curve. Thus none of the \(A_i\)'s has degree five.

Now each \(L_i\) is constant, since \(\deg A_i\le4\) and \(\deg\Delta_i\ge3\). For two different doubled heads the top of \(A_i-A_j\) is a pure power of one coordinate or a nonzero difference of their pure powers. It cannot vanish on \(E_J\), where the corresponding coordinate ratio varies. But the leading factor \(G_i+G_j\) contains \(J\), giving the final contradiction.

No arithmetic experiment or unrestricted moment conclusion is claimed.
