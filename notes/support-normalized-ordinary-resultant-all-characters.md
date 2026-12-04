# Uniform norm for the normalized ordinary resultant, for every nonprincipal character

This is an operator bound, not a positive-to-nonprincipal lower. It gives a whole normalized four-root resultant character bound for **every** nonprincipal multiplicative character, with the actual four slots kept separate. The quadratic case is the previously relevant bare resultant. The characters of other orders are not its formal diagonal gauges.

Let \(p>2\) be prime, extend any nonprincipal multiplicative \(\chi\) to zero at 0, and write \(e_p(z)=e^{2\pi iz/p}\). Use ordered distinct positive pairs \(X=(x,w)\), ordered distinct negative pairs \(Y=(y,z)\), over \(\mathbb F_p\). Define
\[
 K_\chi(X,Y)=
 \chi((w-y)(w-z))\,\overline{\chi((x-y)(x-z))}.
\]
Coincident cross roots have entry zero, not a rational pole interpreted as a number. On the unweighted raw pair spaces,
\[
                         \boxed{\ \|K_\chi\|_{2\to2}\ll p\ }\tag{1}
\]
with an absolute constant independent of the order of \(\chi\). Arbitrary restrictions to raw-pair dictionaries, and separate row and column diagonal contraction gauges, preserve this bound. It is not a statement about an arbitrary entrywise graph mask.

## 1. From the monic quadratic Fourier transform to weighted point-line incidence

First let the column vary over **all** monic quadratic coefficients \((s,u)\) with \(P(T)=T^2-sT+u\). Consider \(\chi(P(w))\overline{\chi(P(x))}\). The original split distinct-root dictionary is obtained by restriction, with two ordered representatives per polynomial. In this extended space the unitary Fourier transform in \(s,u\) is exactly
\[
 \widetilde K_X(\xi,\eta)
    =e_p(\xi(x+w)+\eta xw)\,
        \chi(\xi+\eta w)\overline{\chi(\xi+\eta x)}.               \tag{2}
\]
Indeed \(A=P(x),B=P(w)\) are independent affine coordinates for \(x\ne w\), with
\[
 s=x+w+(A-B)/(w-x),\qquad
 u=xw+(wA-xB)/(w-x).
\]
The two one-dimensional Gauss sums (each modulus \(\sqrt p\) on a nonzero additive frequency and zero on frequency zero) cancel the Fourier normalization \(1/p\); their product phase and the ratio's minus sign cancel. This also proves (2) at the coordinates where a character factor vanishes.

For \(\eta=0\), the remaining \(\xi\ne0\) block is \(e_p(\xi(x+w))\), of norm \(O(p)\) by the one-dimensional Fourier transform and multiplicity at most \(p\) for each sum. For \(\eta\ne0\) put \(\lambda=-\xi/\eta\). After a column phase \(e_p(\eta\lambda^2)\), (2) becomes \(\chi((w-\lambda)/(x-\lambda))\,e_p(\eta(x-\lambda)(w-\lambda))\) on its live entries. Extend this new block to \(\eta=0\) only for an upper bound by restriction. A second unitary Fourier transform in \(\eta\) makes the extended block \(\sqrt p\,M\), where
\[
 M_{(x,w),(\lambda,Z)}
   =\chi(w-\lambda)\overline{\chi(x-\lambda)}
       \mathbf 1_{Z=(x-\lambda)(w-\lambda)} .
\]
Thus zero product gives zero entries here too. Different sums \(x+w\) give different affine lines in the point-line incidence interpretation \(Z-\lambda^2=xw-\lambda(x+w)\).

## 2. Nonquadratic characters: exact Gram and elementary tensor norm

Let \(\psi=\chi^2\) be nonprincipal. If \(X=(x,w)\), \(X'=(x',w')\) have different sums and have disjoint endpoints, they meet at the unique slope
\[
 \lambda=(xw-x'w')/(x+w-x'-w').
\]
At the meeting, equality of their nonzero products implies that their ratio weight is
\[
  (MM^*)_{X,X'}=\psi(x'-w)\overline{\psi(x-w')}.                  \tag{3}
\]
Indeed the meeting gives \((x'-\lambda)/(x-\lambda)=(x'-w)/(x-w')\), by factoring the common numerator, and the ratio of the two original weights is the square of this quotient. Before restriction, the kernel on the right of (3) is exactly a tensor product of two nonprincipal character convolutions, after a coordinate permutation. Each convolution has norm \(\sqrt p\) by the Gauss transform, so their tensor and the restricted matrix \(T\) have norm at most \(p\).

For completeness the Gram corrections have bounded norms, not merely a bounded count of exceptional algebraic patterns.

* Different-sum pairs sharing a head give actual Gram zero, but the right side of (3) on fixed x is the rank-one kernel \(\psi(x-w)\overline{\psi(x-w')}\); subtract its off-diagonal part, of norm at most \(p\). The fixed-tail case is the conjugate rank-one calculation, again of norm at most \(p\).
* Different-sum crossed coincidences give both sides zero, because their meeting product is zero and one factor of (3) vanishes.
* A fixed-sum block of \(T\) is \(J-S\), where J is all ones and S is the permutation swapping the ordered roots. Its true Gram block is \((p-2)I-S\): the diagonal counts the \(p-2\) live slopes; swapped roots give the character sum over \(\mathbb F_p^\times\setminus\{1\}\) of \(\psi\), equal to \(-1\); all other equal-sum pairs have no common slope. The difference \((p-2)I-J\) has norm \(O(p)\), uniformly over fixed sums.

These corrections occupy their indicated disjoint matrix positions (same-head/tail are off-diagonal there). Thus \(\|MM^*\|\ll p\). Together with the radial factor \(\sqrt p\) and the \(\eta=0\) block, this proves (1) even in the full monic extension for \(\chi^2\ne1\).

## 3. Quadratic character and why singular columns cannot be left in

If \(\chi\) is quadratic, the off-diagonal entry in (3) is 1 for different sums and disjoint endpoints. Therefore \(MM^*=J+E\), where \(\|E\|\ll p\): each row and column has only \(O(p)\) shared-root or equal-sum exceptions of size at most one, apart from its diagonal and swapped entry of size \(O(p)\). This proves a norm \(O(p)\) for the extended K after orthogonal projection away from the constant vector on its positive-pair rows. Do not simply drop that projection in the full monic extension: the \(p\) singular-square polynomials give a large constant projection.

After restriction to a **split distinct** quadratic column \(P\), \(\sum_x\chi(P(x))=-1\), and \(\sum_x|\chi(P(x))|^2=p-2\); the first identity is the standard quadratic norm count after completing the square. Its sum over ordered distinct positive pairs is therefore \(1-(p-2)=3-p\). The row-constant projection for the actual column dictionary has norm \(O(p)\), since there are \(O(p^2)\) columns and the normalizing row-constant vector has length \(\sqrt{p(p-1)}\). This finishes (1) for the quadratic character as well.

## 4. A general unequal-arity calculation

For completeness there is an even simpler full-character bound with \(r\) ordered distinct positive roots \(x_1,\ldots,x_r\), \(m\) ordered distinct negative roots \(y_1,\ldots,y_m\), and fixed nonprincipal characters \(\chi_i\) at each positive root. If \(m\ge 2r-1\), the kernel
\[
 \prod_{i=1}^r\chi_i\!\left(\prod_{j=1}^m(x_i-y_j)\right)
\]
has norm \(O_{r,m}(p^{m/2})\). Extend columns to all monic degree-m coefficient tuples. Its unitary coefficient Fourier transform has support on frequencies \(\sum_i a_i(1,x_i,\ldots,x_i^{m-1})\) with all \(a_i\ne0\); each nonzero transformed coefficient has modulus \(p^{(m-r)/2}\) by \(r\) independent Gauss sums. The phase includes the homogeneous top term \(\sum_i a_i x_i^m\) (its overall sign depends on the Fourier convention).

If the unordered positive tuples differ and their union has size at most m, the support spans meet only in the shared root vectors by Vandermonde. That intersection cannot contribute because all \(a_i\) must be units. The only other case is \(m=2r-1\) and disjoint tuples. Their frequency-span intersection is one-dimensional; on its nonzero radial line the total multiplicative character factors cancel between the two rows. The difference of the top-term phases is nonzero along that line, by the size-\((m+1)\) Vandermonde determinant, so its radial sum is \(-1\). Thus the off-diagonal Gram entry here is at most \(p^{m-r}\); even a row-sum over \(O(p^r)\) rows costs \(O(p^m)\). A row and its \(O_r(1)\) permutations of the same root set contribute at most \(O_r(p^m)\) as well. Take a square root and restrict columns; the \(m!\) order multiplicity is a fixed factor. This general estimate does not cover \(r=m=2\), hence the special incidence calculation above.

## 5. What this does and does not buy on the actual ordinary-marked source

For a real \(2+2\) block, write \(a=x-y,\ c=x-z,\ h=x+w-y-z\), and \(R=(x-y)(x-z)(w-y)(w-z)\). The exact identity
\[
 R-(ac)^2=ac\,h(w-x)
\]
shows that at any native prime with distinct signed-clean root residues the ordinary congruence \(p\mid h\) is **equivalent** to \(R/(ac)^2=1\) in the field. It is thus exactly the average of all multiplicative characters of this normalized real code, not just a quadratic sign. The inverse direction uses the actual raw nonzero-unit denominators and \(w-x\). Under the same ordinary projection its nonprincipal characters all equal 1, while on the unprojected dictionary (1) applies to each fixed character.

These two facts alone do not establish a new signed lower: the principal term of this Mellin expansion is exactly the positive \(1/(p-1)\) contribution, and the ordinary mask can support an all-positive equal-sum block. In particular no independent second \(1/p\) or \(1/n\) follows. Likewise the local square of the bare product is not a forecast of its exact squareclass.

For the distinct exact integer question, the known bounded-height power-difference receiver has this short three-root corollary: a menu for a fixed exact signed squareclass of \(R\), depending only on true \(x,y,z\), gives \(M^{o(1)}\) choices of the fourth root per class. Indeed \(R=ac(h-a)(h-c)\) and fixing the class of \((h-a)(h-c)=D u^2\) gives \((2h-a-c)^2-4D u^2=(a-c)^2\ne0\). This is the ordinary binary norm in [support-score-powerclass-prefix §2](https://github.com/Su-long-ai/math/blob/e3f7b6f02bab22ab6d2f7acf685c77e4e73e1a61/notes/support-score-powerclass-prefix.md), not a new global class supplier.

[Regression](../experiments/support-normalized-ordinary-resultant-all-characters.js) checks the coefficient Fourier identity and corrected Gram numerically to round-off over several small primes and character orders, including the singular quadratic-column distinction and the unequal-arity radial calculation. The unrestricted eighth remains open.
