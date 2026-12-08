# Uniform nonpure head Picard exceptions under quadratic coefficient drift

**Unrestricted scalar eighth moment OPEN.** In the [nonpure fixed-head Picard theorem](https://github.com/Su-long-ai/math/blob/376a2c95377ee4826010bac72b0a6201650e8b4b/notes/support-nonpure-fixed-head-picard-jumps-paid.md), the integer coefficient \(\kappa\ne0\) in \(f(T)=T^3+\kappa T\) can in fact vary through all polynomial-height values. The old fixed-\(\kappa\) Jacobian argument alone would not imply this. The new uniform step counts a Galois-involution locus on each **fixed** normalized label curve by the elementary rank and height bounds below.

## 1. Uniform quadratic-twist packing on one fixed abelian variety

Let \(J/\mathbf Q\) be fixed, denote by \(\widehat h\) the height from a fixed symmetric ample bundle, and let \(K_d=\mathbf Q(\sqrt d)\) for square-free \(d\). Write
\[
 J(K_d)^-=\{D\in J(K_d):\sigma D=-D\}
\]
for the nontrivial quadratic automorphism \(\sigma\), with the trivial field handled separately. For a fixed constant \(C\), uniformly for \(1<|d|\le M^C\) (and likewise the bounded \(d=-1\)),
\[
    \#\{D\in J(K_d)^-:\widehat h(D)\le C\log M\}=M^{o(1)} .
\tag{1}
\]
We use two different elementary ingredients.

* **Rank.** This group is the \(\mathbf Q\)-rational group of the quadratic \([-1]\) twist of \(J\). The \(2\)-torsion is unchanged as a Galois representation. Over the fixed splitting field \(K_2=\mathbf Q(J[2])\), Kummer for \([2]\) on the twist puts its Mordell–Weil group modulo 2 in a fixed number of squareclass coordinates of \(K_2\). These classes are unramified outside the fixed primes of bad reduction of \(J\), the primes over 2, and the primes over \(d\): at any other place the twist has good reduction by unramified descent and the \([2]\)-torsor at an integral point is finite étale on the abelian scheme. Thus the valuations of these squareclasses outside that set are even. Their dimension is \(O_J(1+\omega(d))\) by the \(S\)-unit rank and the fixed class group of \(K_2\) (equivalently use the \(S\)-class group quotient). This bounds the rank over \(K_2\) and in particular the anti-invariant rational rank. No uniform class-group bound for the changing \(K_d\) is used.
* **Minimum height.** A nontorsion anti-invariant point is not rational, since a rational anti-invariant point is killed by 2. In some affine chart of a fixed rational projective embedding of \(J\), one coordinate ratio \(\alpha\) therefore generates the quadratic field \(K_d\). Its primitive minimal polynomial has coefficients of size \(O(e^{2h(\alpha)})\), where \(h\) is absolute logarithmic height. The field discriminant divides that polynomial discriminant, so \(\log|\operatorname{disc} K_d|\le 4h(\alpha)+O(1)\le O_J(1+\widehat h(D))\) by the fixed height comparison. For large \(|d|\) this gives \(\widehat h(D)\gg_J\log(2|d|)\). The bounded \(d\)'s use Northcott for the finitely many groups. Torsion in degree \(\le2\) is uniformly finite by Northcott on the fixed variety, independently of the twist.

Modulo this bounded torsion, the induced canonical-height lattice packs the ball of radius \(O(\sqrt{\log M})\) with minimum spacing \(\gg_J\sqrt{\log(2|d|)}\). The bound is
\[
 O_J(1)\left(1+O_J\sqrt{\frac{\log M}{\log(2|d|)}}\right)^{O_J(1+\omega(d))}.
\]
For \(\log(2|d|)\le \log M/(\log\log M)^2\) use \(\omega(d)\ll\log(2|d|)\). Above this threshold the log of the parenthesis is \(O(\log\log\log M)\), and \(\omega(d)=O(\log M/\log\log M)\) uniformly in the polynomial-height range. Both give \(o(\log M)\) in the logarithm, proving (1).

A useful curve form is the following. Let \(Z/\mathbf Q\) be a fixed smooth projective curve of positive genus with fixed involution \(\iota\). Count \(P\in Z(K_d)\) of polynomial height satisfying \(\sigma P=\iota(P)\). If any such points exist, choose one \(P_0\) in the counted height window. The differences \(D=[P-P_0]\in J_Z(K_d)\) are injective in \(P\), of canonical height \(O(\log M)\) by height comparison on the fixed curve, and satisfy \(\sigma D=\iota_*D\). Their projections \((1+\iota_*)D,(1-\iota_*)D\) lie respectively in \(J_Z(\mathbf Q)\) and \(J_Z(K_d)^-\). The pair map has bounded kernel contained in \(J_Z[2]\); both heights are \(O(\log M)\) since \(\iota_*\) is fixed. Count the rational part by fixed Mordell–Weil and the other by (1). This also gives \(M^{o(1)}\). There is no need for a rational point to embed \(Z\): one can compare heights via a fixed Abel–Jacobi embedding over a fixed finite extension and then use the actual rationally defined difference map. The proof also works for a fixed finite nonconstant height map on \(Z\), such as the label's \(\ell\)-map, by comparison of ample line bundles.

## 2. The physical Picard exceptions, uniformly in \(\kappa\)

For an actual head \(h\), put \(\ell=S-f(h)\ne0\). All earlier line identities and geometric monodromy are independent of \(\kappa\) after the rescaling \(\alpha^2=\kappa,\ L_*=\ell/\alpha^3\). In particular the \(\nu\) top labels and ordered direction labels \(a_i\), normalized by \(\sum a_i=1\), do not change at all: their equations depend only on \(27L_*^2\). The nine-line divisor exceptions \(f(u)=\ell\) and the finitely many singular \(\ell\)'s are paid as before, uniformly by monicity and the exact \(f(h)+f(u)=S\ne0\).

On the fixed normalized top curve
\[
 \nu^3-12\nu-20=27L_*^2
\]
and on the fixed normalized genus-four and genus-one section curves from the prior proof, there is a rational involution fixing all slot labels and sending \(L_*\mapsto-L_*\). It preserves each section component (their three geometric degrees are distinct). A rational true label on the original \(\kappa\)-family therefore goes to a point over \(\mathbf Q(\sqrt{\kappa})\) with exactly the \(\sigma P=\iota(P)\) relation. All these curves have positive genus and are **fixed at \(\kappa=1\)**, so §1 applies using their \(L_*\)-height. Their normalizations are canonical over the nonsingular cover opens; the removed base points are finitely many normalized values and still give only boundedly many original \(\ell\)'s for a specified \(\kappa\). The square-free part of a nonzero polynomial-height \(\kappa\) is polynomial height, and \(h(L_*)=O(\log M)\) on the actual source. Thus the count of original rational exceptional levels on these components is \(M^{o(1)}\) **uniformly**. The constant section component still gives the actual rational root of \(f(T)-\ell\) by its exact formula already in the original \(\kappa\) coordinates; it is not treated by genus.

The fixed-head Picard-rank-one conclusion now follows with a uniform subpower exceptional head count at every specified true nonzero \(S\), even for \(\kappa\) drifting at polynomial height. The preceding geometric field/line proof requires no change. For a primitive cubic with polynomial-height coefficients, apply the integral depression of the raw arguments \(x\mapsto3A x+B\), of polynomial height; an original affine scale is an injection on physical heads. The weighted ledger counts only original roots: fixed physical head plus mate, then solve its nonzero complementary true binary score by the uniform integer divisor/degree-two cap. The Picard jump removal costs the same \(\ll Ln/U\) on the original dyad, or absolute \(Ln^5\) before independent prime naming.

## 3. Consequence, and what is not uniformized here

The genuine [raw degree-six payment](https://github.com/Su-long-ai/math/blob/f94a727d3414a318abc68d4def31203b468eca69/notes/support-nonpure-degree-six-head-rational-carriers-paid.md) now holds uniformly across this polynomial-height coefficient family as well. Its fixed positive-genus shape curve and bounded-size coefficient recovery are independent of \(\kappa\). Only the final rational dilation \(\lambda^2=\kappa'/\kappa\) restores the specified coefficient, with at most two choices; it does not alter the fixed shape curve's rank. The exact double-head critical intersection also uses fixed-degree Bézout and elementary coefficient identities, not the variable Picard rank.

The separate [one-head critical large raw divisor test](https://github.com/Su-long-ai/math/blob/59d4e12c08ccdb04736d6b86fc871594d9772ea8/notes/support-critical-fixed-head-paid-by-disjoint-raw-congruence.md) still explicitly requires an already normalized hereditary source or a fixed affine change for its raw congruence pitch. This note does **not** remove that content restriction for a single head under drifting primitive affine coefficients. High raw degree, an actual rational carrier supplier, and the original above-self signed lower remain open.
