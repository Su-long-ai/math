# Literal nonpure Fano \(S_6\) monodromy and an arithmetic packet-trace receiver

Fix the actual nonpure \(f(x)=x^3+\kappa x\), \(\kappa\ne0\), and a smooth original raw level
\[
 V_t:\quad \sum_{i=1}^4 X_i^3+\kappa W^2\sum_i X_i=tW^3.
\]
The signed roots in the affine chart \(W=1\) are the original four physical roots with their actual prescribed signs. Let \(L_1,\ldots,L_6\) be the lines through a row \(P\) in the étale six-direction chart. We prove:
1. For fixed \(\kappa\), outside finitely many literal levels, the **geometric function-field** group of the actual line-incidence cover over \(V_t\) is \(S_6\). This is not a specialization assertion on the true integer rows.
2. On the original unexceptional levels from the [mod-prime division cut](support-nonpure-exceptional-division-levels.md), if a true row's **actual arithmetic** six-direction Galois group is \(S_6\) or \(A_6\), then on the declared clean cone chart the six projected points on one genuine Eckardt elliptic factor have only the total-sum relation over \(\mathbb Z\). Including elliptic torsion does not add another relation.
3. On an additional generic rank-three open, prescribing a literal **proper subset** sum from one such row leaves only \(O(1)\) true target rows at its exact \(t\), even with the subset and its sign free and no fixed splitting-field menu. Consequently the original eight-root portion with that supplied packet relation costs \(O(n^4M^{o(1)})\) on this open, plus already paid whole levels. No such relation or arithmetic \(S_6/A_6\) abundance is claimed supplied by the original scalar excess; the closed complements of the rank-three or clean charts are not paid here.

## 1. An actual simple branch in the nonpure pencil

The general-cubic [Gounelas–Kouvidakis NYJM Theorem C/Proposition 5.3](https://nyjm.albany.edu/j/2025/31-23v.pdf) does not by itself apply to our symmetric pencil; their Remark 4.2 makes clear why knowing one line of second type does not by itself rule out another ramified line in the same fibre. We supply a literal simple branch.

Use a (geometric, not necessarily separated) point \(P=(a,-a,b,0)\) on \(t=f(b)\), with \(ab\kappa\ne0\). For an affine direction \((v_1,v_2,V,Z)\) set \(U=v_1+v_2,D=v_1-v_2\), \(A=3a^2+\kappa,B=3b^2+\kappa\). The directional equations in projective space are
\[
   AU+BV+\kappa Z=0,\qquad aUD+bV^2=0,\qquad
                \frac{U^3+3UD^2}{4}+V^3+Z^3=0 .
\]
At \(U=0\) there is exactly one direction on the conic: \((U,V,Z)=(0,0,0)\), \(D\ne0\). On the fixed \(D=2\) chart the conic gives \(U=-b V^2/(2a)\) and \(Z=(-AU-BV)/\kappa\), so the last equation has a nonzero quadratic coefficient \(-3b/(2a)\) in \(V\). This point therefore has multiplicity exactly two. On \(U=1\) the four other directions are roots of
\[
 P(V)=a^2+3b^2 V^4+4a^2 V^3-4a^2\big((A+BV)/\kappa\big)^3 .
\]
At \(\kappa=1,a=2,b=1\), this quartic is squarefree modulo 5 (explicit Euclidean check in the regression). Keep \(a=2\) after the fixed geometric scaling \(\sqrt\kappa\). Its leading coefficient is nonzero for \(b\ne0\) and its discriminant is a nonzero polynomial in \(b\); every remaining \(t=f(b)\) outside a fixed finite set with \(\kappa\) fixed has the displayed branch. Geometric scaling replaces \(t\) by \(t/\kappa^{3/2}\) and is used only to exhibit the branch, not to count integer levels.

There is a transverse unfolding *at fixed \(t\)*. Write \(x_1=a+\epsilon/2,x_2=-a+\epsilon/2,x_3=b\), and solve for \(x_4\) near 0 by its nonzero derivative \(f'(0)=\kappa\). On the local \(D=2\) direction chart, eliminate \(Z\) with the linear direction equation, and solve the polar quadratic for \(U\) at \(V=\epsilon=0\); its \(U\)-derivative is \(2a\) and its \(\epsilon\)-derivative is 1 (the latter is exactly \(v_1^2/2+v_2^2/2\) at the displayed direction). Thus \(U_\epsilon=-1/(2a)\). The cubic's derivative in \(\epsilon\) after elimination is \(-3/(2a)\), since its first derivative in \(Z\) there is zero. Consequently the unique double root is simply exchanged on a small transverse loop, while the other four remain unramified.

For 2-transitivity, unlike their Theorem C, [Gounelas–Kouvidakis, *Measures of irrationality*, Lemma 3.3(3)](https://arxiv.org/pdf/1707.00853) applies to a general line on **any smooth cubic threefold**: its incidence curve of distinct intersecting lines is irreducible. The ordered pair of distinct lines through a general \(P\) corresponds to their incidence pair with unique intersection point. Over the Fano surface of the first line the general incidence fibre is the cited irreducible curve, so the ordered-pair cover is irreducible. More explicitly, any component above the étale raw open dominates \(V_t\) and is three-dimensional. If its first-line projection missed a dense open of the Fano surface, it would involve at most a one-dimensional line family; finite directions above the raw open then give dimension at most two, a contradiction. The generic fibre yields a single dominant component. The geometric group is 2-transitive and contains the transposition proved above, so is \(S_6\). The sextic splitting extension of the raw function field is regular over its base field of constants; this generic disjointness from constant elliptic division extensions is distinct from any individual specialization.

## 2. Actual \(S_6/A_6\) rows, torsion and linear relations

Now suppose the splitting field \(L_P/\mathbb Q\) of the specialized six distinct lines is actually \(S_6\)- or \(A_6\)-Galois on its six lines, and \(t\) survived the mod-prime division cut. For every prime \(\ell\), the intersection of \(L_P\) and \(\mathbb Q(E_t[\ell])\) realizes a common Galois quotient of the two groups.

For \(\ell\ge7\), that common quotient has order dividing 720, prime to \(\ell\), so kills all transvections in \({\rm GL}_2(\mathbb F_\ell)\) and hence its \({\rm SL}_2\). For \(\ell=3,5\) the only possible common quotient is trivial or quadratic: \(|{\rm GL}_2(\mathbb F_\ell)|\) is 48 or 480, neither divisible by 360 or 720, and among the two possible actual groups \(S_6\) and \(A_6\), the only proper nontrivial quotient is the sign quotient of \(S_6\). A quotient of order two also kills every odd-order transvection, hence \({\rm SL}_2\). For \(\ell=2\) the group over \(L_P\) still contains the alternating subgroup in \({\rm GL}_2(\mathbb F_2)\simeq S_3\), which acts without fixed nonzero vectors. Thus \(E_t(L_P)\) has no prime-order point, and is torsion-free. No assumption that the specialized Fano and elliptic splitting fields are entirely disjoint is necessary.

Use the single projection in the cone belonging to pair \(12\), and assume \(u d\ne0\), \(u=x_1+x_2,d=x_1-x_2\), writing \(P=(x_1,x_2,x,y)\). The actual prior [cone formula](support-polar-gram-triple-trace-elliptic-projection.md#2-genuine-nonpure-cone-coordinates-and-the-finite-fano-map) identifies the projection with a plane elliptic cubic \(E_t\) with its rational infinity flex as origin. For an elliptic coordinate \((r:s:W)\), the point of the line on this cone hyperplane is recovered uniquely by the coefficient identity
\[
                 D_{\rm gap}=-2(ar+bs+cW)/(ud),
 \quad a=x^2+\kappa/3,\quad b=y^2+\kappa/3,\quad c=2\kappa h/3-t,\quad h=u+x+y.
\]
Here \(D_{\rm gap}\) is the difference of the cancelled \(12\) gate coordinates. The gate at the Eckardt vertex itself would have \(r=s=W=0\), forcing \(D_{\rm gap}=0\), impossible. Hence the six elliptic labels \(P_i\) are all distinct, and they sum to zero as the intersection divisor \(6O\) of its actual conic (see §4).

The map \(\mathbb Q^6\to E_t(L_P)\otimes\mathbb Q\) given by the \(P_i\) is Galois equivariant. It kills the constants and is injective on the standard augmentation space: this rational representation is absolutely irreducible for both groups since their natural actions are 2-transitive (the rank-two endomorphism space of the full permutation representation consists of the matrices constant on the diagonal and off-diagonal). Its image is not zero by label distinctness and torsion-freeness. Consequently a proper subset sum is nonzero and the only rational dependence is the total sum. This also excludes any literal integer nonconstant dependence modulo torsion.

## 3. Comparing independently realized true rows

For rows \(P,Q\) at the same exact \(t\), both with actual arithmetic group \(S_6\) or \(A_6\), assume a nontrivial linear relation between their projected points, with coefficients nonconstant on both sides. If their full splitting fields differ, their intersection is at most quadratic by the normal quotients of \(S_6,A_6\); the subgroup acting on \(P\)'s labels while fixing the \(Q\)-field then contains \(A_6\). The standard module has no invariants under \(A_6\), so cannot give this relation. Thus the two specialized fields must actually be equal. In the same field the two nonzero standard images in \(E_t(L_P)\otimes\mathbb Q\) must agree by irreducibility. Their two degree-six actions of the common group have equivalent standard representations.

To see the actions are equivalent as **permutations**, not just as rational representations, consider them via their induced automorphism on \(S_6\) or \(A_6\). For \(S_6\), equal permutation characters imply that transpositions map to transpositions: an involution fixing four letters is a transposition. The maximal pairwise noncommuting sets of five transpositions are stars at the six letters (a triangle has only three). Preservation of stars yields a permutation of the letters, which sends every transposition correctly and induces the automorphism. For \(A_6\), equal characters similarly preserve 3-cycles, as order-three permutations fixing three letters. Their inverse-pairs correspond to triples of letters. For two different triples, disjoint support gives commuting cycles, a single overlap gives a product of order five, and a double overlap gives product order two or three; hence preserve the adjacency of double intersection. Its maximal cliques are the triples containing one fixed pair, or the four triples inside one fixed four-set: starting with \(P\cup\{x\},P\cup\{y\}\) with \(P\) a pair, an additional adjacent triple not containing \(P\) must lie in \(P\cup\{x,y\}\), and this rules out any triple elsewhere. The two kinds are distinguished by the groups generated by their cycles: respectively \(A_6\) (successively adjoin a letter using a 3-cycle with the fixed pair) and \(A_4\). Thus the fifteen fixed pairs are permuted preserving their intersection adjacency, detectable by whether their stars have a triple in common. Its maximal cliques of size five are the six stars at letters (the triangle alternatives have size three). After relabeling, every 3-cycle support is fixed. The choice whether to invert each 3-cycle must agree on adjacent triples: with two shared letters, product order is two in one orientation and three in the other, as checked directly on \((123),(124)\). The adjacency graph is connected, so the inversion choice is global. Global inversion is impossible since noncommuting 3-cycles can have product a 3-cycle, whereas \((AB)^{-1}\ne A^{-1}B^{-1}\). Thus this automorphism also comes from a permutation of letters.

After relabeling consistently, the two maps of the standard modules differ by one nonzero rational scalar, since their equivariant endomorphism ring is \(\mathbb Q\) by 2-transitivity. For a genuine proper subset comparison \(\sum_{i\in I}P_i=\pm\sum_{i\in J}Q_i\), the two centered indicator vectors have exactly two values whose difference is one. Therefore the scalar is \(+1\) or \(-1\). The full unordered six labels of \(Q\) are the labels of \(P\) or their actual elliptic negatives. These are literal equalities: the source field had no torsion, so equality after tensoring introduces no error. No bounded-field-height search or short field menu has been used.

## 4. A fixed elliptic conic reads only boundedly many true targets on the rank-three open

The six labels in §2 are the six intersections of \(E_t\) with the following actual conic obtained from the polar quadratic:
\[
 \mathcal Q_P(r,s,W)=
    \lambda(ar+bs+cW)^2+3x r^2+3y s^2
       +(\kappa h-3t)W^2+2\kappa(r+s)W,\qquad
 \lambda=3/(ud^2).
\]
This proves the sum-zero assertion by the infinity flex. A sextuple of distinct labels determines the conic uniquely: two restrictions to \(E_t\) have the same zero divisor in \(\mathcal O_{E_t}(2)\), so they are proportional, and a degree-two plane polynomial cannot contain the smooth degree-three elliptic cubic. Negation on this elliptic cubic swaps \(r,s\), so for either sign only a fixed pair of possible conics remains.

At a fixed \(t\) the raw parameter map \(P\mapsto[\mathcal Q_P]\in\mathbb P^5\) has rank three on a nonempty open outside finitely many levels. Here is an explicit test. Use \((u,x,y)\) as local parameters whenever \(ud\ne0\) by the implicit gap-square equation
\[
            t=(u^3+3ud^2)/4+\kappa u+f(x)+f(y).
\]
At \(c=0\), variation of the difference of the \(rW,sW\) coefficients is \(2\lambda(a-b)\,\mathrm dc\), so if \(a\ne b\) any kernel differential has \(\mathrm dh=0\). Both unchanged \(rW,sW\) coefficients equal \(2\kappa\ne0\), which fixes the infinitesimal projective scale. The derivative of the \(rs\) coefficient then gives \(\mathrm d\lambda/\lambda+\mathrm da/a+\mathrm db/b=0\). Put \(\delta=\mathrm da/a-\mathrm db/b\). The remaining \(r^2,s^2\) coefficients imply \(\mathrm dx=-\lambda a^2\delta/3\), \(\mathrm dy=\lambda b^2\delta/3\), hence
\[
                         (1+2\lambda(ax+by)/3)\delta=0.
\]
When the factor is nonzero, \(\mathrm dx=\mathrm dy=\mathrm du=0\). An exact geometric witness is \(\kappa=1,u=1,x=1,y=0,t=4/3,d^2=-23/9\); \(c=0,a=4/3,b=1/3,\lambda=-27/23\), and the last factor is \(-1/23\). This is a smooth complex raw level, and its role is only to certify a nonzero rank minor. By the geometric \(\sqrt\kappa\) scaling it works for all fixed \(\kappa\ne0\). The rank-three locus is generic over the \(t\)-line because a nonzero minor on the irreducible family stays nonzero on the generic fibre and on every smooth fibre outside a finite set (equivalently, constructible dominance contains a nonempty base open).

On this rank-three open the fibre of any prescribed conic is zero-dimensional, with bounded cardinality by the bounded-degree displayed formulas and elimination or Bézout. Thus the two conics from §3 give \(O(1)\) actual targets for each true input row at fixed score. There are at most \(n^4\) inputs; the full ordered two-shore count on the supplied paired-packet stratum is \(\ll n^4\) there. The condition does not assert a rational packet trace for one actual \(S_6\) row (there is no proper stable packet), and it is genuinely different from paying every row by allowing an arbitrary companion trace. No original positive extraction of the paired relation is established.

[Exact regression](../experiments/support_nonpure_fano_six_packet_trace.js) verifies the Eckardt boundary quartic, the projective coefficient rank witness, and all relative orientations of overlapping 3-cycles used in the \(A_6\) comparison.
