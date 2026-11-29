# Carry-free weighted actual-line and small-plane-height cuts

Let $A$ be in a proper balanced root box $z=gx+hy$ with positive integer digits $x,y\in[1,L]$, integer coprime pitches $1\le g\le h$, and polynomial height in $M$. Assume $h\gg L$. Use $\sigma=(1,1,-1,-1)$, $\mathcal C(z)=\sum_i\sigma_i z_i^3$, and fix $\ell\ne0$. Discard cross-side equal roots. These are cuts on actual tuples at the scalar level, no labels pinned or summed. They are not a bound on the whole remaining fibre.

## 1. Actual rational lines: modular projection instead of enumerating carry powers

A rational affine line of score $\ell$, in the space of the four **actual roots** $z$, has primitive integer direction $w$ with $r=\|w\|_\infty$, and
\[
 \mathcal C(w)=0,\qquad \sum_i\sigma_i w_i z_i^2=0,\qquad
 \sum_i\sigma_i w_i^2 z_i=0.
\]
If $w$ has full support, its nondegenerate diagonal quadratic form $Q_w(z)=\sum_i\sigma_i w_i z_i^2$ has isotropic $w$. Consequently the quotient zero norm on $w^\perp/\mathbb Q w$ has either no nonzero rational point or exactly two rational directions. On either such direction with representative $a$, the scalar $\mathcal C(k a+t w)=k^3\mathcal C(a)$; the prescribed nonzero value fixes $k$ if possible. Thus at most two actual rational lines per direction. A zero-support $w$ has support of size two and equal absolute magnitudes, by Fermat's theorem for exponent three; then the polar linear equation on positive roots forces cross-side equality, which is excluded.

For any one line and one of its admitted tuples $z_0=gx_0+hy_0$, all other admitted short-digit vectors satisfy
\[
  x-x_0\in\mathbb Z w+h\mathbb Z^4 .
\]
Indeed $w\wedge(z-z_0)=0$, reduce modulo $h$ and cancel the unit $g$; for primitive $w$ vanishing of every wedge coordinate modulo $h$ means the vector is a multiple of $w$ modulo $h$. This last implication also follows by choosing an integral linear functional $\alpha$ with $\alpha(w)=1$ and applying it to the wedge.

Let $\pi_w$ be orthogonal projection onto $w^\perp$. The possible differences $\pi_w(x-x_0)$ lie in the rank-three lattice $\Lambda=h\pi_w(\mathbb Z^4)$ in a ball of radius $O(L)$. Write its successive minima as $\lambda_1\le\lambda_2\le\lambda_3$. For any $j\in\{1,2,3\}$,
\[
 \lambda_1\cdots\lambda_j\gg h^j/r.
\]
To see this, express independent vectors achieving these minima as $h\pi_w(a_i)$ with $a_i\in\mathbb Z^4$; their $j$-fold wedge has norm $h^j\|w\wedge a_1\wedge\cdots\wedge a_j\|/\|w\|$, which is at least $h^j/\|w\|$ because the numerator wedge is nonzero integral. The standard lattice point bound in a ball (or the bounded-dimension reduced basis/dual argument in the [lattice projection note](fiber-rank-two-gap-lattice-projection.md)) now gives
\[
 \#(\Lambda\cap B(O(L)))\ll \prod_{i=1}^3(1+L/\lambda_i)
 \ll 1+Lr/h+L^2r/h^2+L^3r/h^3
 \ll 1+Lr/h .
\]
Each projected vector corresponds to one affine translate of $w$ for the $x$ digits. Once this is fixed, the relation $z=gx+hy$ and the actual line force $y$ into one affine translate of $w$ too. As $w$ is primitive, each translate contains at most $O(1+L/r)$ integer vectors from the respective digit box. Thus one actual line has at most
\[
             O\bigl((1+Lr/h)(1+L/r)^2\bigr)
\]
admitted tuples. There is no dependence on the number of carry labels, and the actual line need not be a line of any pinned digit curve.

### The rational diagonal directions cost only $O_\eta(M^\eta|A|)$

If the projective direction lies on a rational line of $\mathcal C(w)=0$, the four slots pair into cancelling groups. This follows directly by Vandermonde on binary cubic powers restricted to the rational projective line.

* In a cross-side pairing take $w=(a,b,a,b)$ after relabeling, with $ab\ne0$. The signed pair differences $d_1,d_2$ of actual roots are fixed and nonzero, while pair sums vary as $S+2at,T+2bt$. Vanishing of the quadratic and linear coefficients in $t$ in $4\mathcal C(z)=d_1^3+d_2^3+3d_1S^2+3d_2T^2$ gives $d_1a^2+d_2b^2=0$ and $S/a=T/b$. Translating $t$ formally makes both sums zero at once, so $d_1^3+d_2^3=4\ell$. This nonzero two-cube equation has divisor-many pairs, and each fixes the absolute direction ratio $a:b$.
* In the same-side pairing take $w=(a,-a,b,-b)$. The same-side sums $S,T>0$ are now fixed, and root differences vary as $D+2at,F+2bt$. Vanishing of the quadratic and linear coefficients gives $Sa^2=Tb^2$ and $D/a=F/b$. Translate $t$ to make both differences zero: $S^3-T^3=4\ell$. Again there are divisor-many pairs and each specifies the absolute direction ratio.

Each signed direction ratio has only finitely many primitive oriented possibilities. There are at most two actual lines per such full-support direction as above, and an actual line has at most $|A|$ points since a nonconstant root coordinate identifies its parameter.

### Off-diagonal directions

Outside the rational lines of $\mathcal C(w)=0$, the signed homogeneous direction count in a dyadic shell $r\asymp R$ is $O_\eta(M^\eta R^{4/3})$ by [Heath-Brown, *The density of rational points on cubic surfaces*, Theorem 1](https://ora.ox.ac.uk/objects/uuid%3A04b73804-727f-43e4-bb2d-b99e175903e6/files/m9ec4d87761c586cdadad7b977f9b3bb8), applied to the fixed diagonal surface. It does not require the entries of $w$ to have the signs of the actual roots. Summing the preceding per-line estimate over dyadic $R\le L$ gives
\[
 \sum_{R\le L} O_\eta\!\left(M^\eta L^2R^{-2/3}(1+LR/h)\right)
       \ll_\eta M^\eta(L^2+L^{10/3}/h).
\]
In particular if $h\gg L^{4/3}$, **all actual rational lines of primitive direction at most $L$**, including lines whose digit curves are smooth, can be removed at target volume. If one also removes directions up to $R_0\ge L$, the additional bound is $O_\eta(M^\eta(R_0^{4/3}+L R_0^{7/3}/h))$, from the same formula. Larger direction ranges need additional information.

## 2. A carry-free cut for very small primitive digit-plane height

Let $x,y\in[1,L]^4$ be linearly independent as rational vectors and $W=\operatorname{span}_\mathbb Q(x,y)$. Write
\[
 D=\gcd_{1\le i<j\le4}(x_iy_j-x_jy_i),\qquad
 H(W)=\|x\wedge y\|/D.
\]
The primitive lattice $W\cap\mathbb Z^4$ has covolume $H(W)$, since its exterior basis is the primitive integer representative of $x\wedge y$. The actual integer root tuple $z=gx+hy$ lies in that lattice. Write its coordinates in an integral lattice basis; restricting $\mathcal C$ to $W$ now gives an integral binary cubic form $F_W$. If it is identically zero, this $W$ has no nonzero-level tuple. Exclude the pure-cube case (a fixed nonzero level there lies on a rational affine line).

For all other $W$, there are $O_\eta(M^\eta)$ actual integer root tuples at level $\ell$ per $W$. For irreducible $F_W$ this is the uniform-in-the-form [Evertse Thue equation bound](https://ir.cwi.nl/pub/2471/2471D.pdf), in degree three of the form $C_3^{1+\omega(|\ell|)}$, hence $M^\eta$; equivalently see the fixed-degree consequence in [Evertse–Győry–Stewart](https://real.mtak.hu/160718/1/1806.00355.pdf). For reducible $F_W$ take an integral primitive rational linear factor $L_0$ and an integral quadratic cofactor. For each signed divisor $d\ne0$ of $\ell$, impose $L_0=d$. On this line the quadratic cofactor is a nonconstant polynomial, since otherwise homogeneity would make the cofactor a scalar multiple of $L_0^2$, the excluded pure cube. Thus there are at most two points per signed divisor. Properness makes the digits unique for each actual root tuple.

There are $O(H_0^4)$ rational planes of height $H(W)\le H_0$. For an elementary upper bound, the six primitive Plücker coordinates, each of size at most $H_0$, satisfy one equation $p\cdot q=0$ for two integer triples $p,q$ (permute coordinates and change one sign in the usual relation). If $p=0$, there are $O(H_0^3)$ options. Otherwise write $p=d p_0$ primitive, $\|p_0\|_\infty=r$. After putting a largest coefficient in the third slot and taking $s=\gcd((p_0)_1,(p_0)_3)$, the equation forces $q_2$ into the zero class modulo $s$ and then $q_1$ into one class modulo $r/s$; $q_3$ is determined. Thus $O((1+H_0/s)(1+H_0 s/r))=O(H_0+H_0^2/r)$ choices of $q$. A dyadic shell has $O(r^3)$ choices of $p_0$ and $O(H_0/r)$ scales $d$, totaling $O(H_0^2r^2+H_0^3r)$, which sums to $O(H_0^4)$. Overcounting nonprimitive Plücker points is harmless.

Hence all non-pure digit planes of $H(W)\ll L^{1/2}$ cost $O_\eta(M^\eta L^2)$ at the actual nonzero score. In particular this cuts the branch $D\gg L^{3/2}$ without any separation requirement on the pitches. It does not force large $D$ in general; generic primitive digit planes can have height of order $L^2$.
