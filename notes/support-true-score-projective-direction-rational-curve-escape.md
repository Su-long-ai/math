# The original signed-score / projective-gap cloud escapes every bounded-degree rational curve

**The unrestricted eighth moment is open.** This prices a nonlinear obstruction on the genuine \(C\)-cut, without measuring at a substitute prime. It complements the [exact original-multiplier Paley projection](support-full-native-multiplier-six-line-spectrum-and-c-cut.md). There is no claim that collisions at a single dyadic set of primes must lift to one of these curves.

Fix a nonzero signed score
\[
 C=f(a)-f(y)-f(A)+f(Y),\quad G=f(a)-f(y),\quad j=a-y,\quad r=A-Y,\quad u=j/r
\]
on true eligible quartets \(E\), with both nonzero raw gaps and nonzero exact binary scores. Write \(n\) for raw palette size, \(M\) for the height bound, \(L=M^{o(1)}\) with constants allowed to depend on fixed degree bounds. All rational/integer heights below are \(M^{O(1)}\) unless otherwise stated. For the opposite shore the same statement holds after the genuine reciprocal \(u\mapsto1/u\); this is the \(v=s/k\) occurring in \(\chi_p(u-v)\). Write \(U_C\) for the unpruned relevant upper bound on the number of physical rows at \(C\), so \(\sum_C U_C\le Ln^4\).

**A. Exact escape.** Any fixed-degree geometrically irreducible rational curve in \(\mathbb A^1_G\times\mathbb P^1_u\) has at most \(Ln\) physical quartets at \(C\). The curve may be chosen after inspecting all rows of that \(C\). It need not be a graph over either axis, nor avoid \((0,0)\) or \((C,\infty)\), and need not be supplied with a parametrization. A bounded union of such components has the same bound. With any opposite shore this costs at most \(Ln^5\) in all true octets, likewise after marking a prime divisor of the genuine nonzero lag at a divisor loss. Constant \(G\) costs \(L\) by the two nonzero exact binary scores, and constant \(u\) is a line in the true gap plane.

**B. Actual native reduction.** Per \(C\), take an integral primitive implicit template of polynomial height as above. For \(E\) only require \((G\bmod p,j/r\bmod p)\) to lie on its reduction at the *actual assigned* \(p\mid G(E)-G(F)\ne0\), not on the rational curve itself. Suppose at most \(R\) target quartets occur per true \((C,p,G\bmod p)\); masks can be further arbitrary. Then the global price is
\[
                              L(n^5+n^4 R).
\]
This is \(Ln^5\) on the [published native bank](../checkpoints/original-one-index-pooled-native-primes-and-empirical-null.md), whose real score rosters were pruned at \(R=L U/P\le n\) in its specified parameter range. After defining the \(C\)-template one is **not** allowed to alter it separately at each hidden prime. The same estimate holds on either shore. Take any fixed number of templates per \(C\) at a corresponding multiplicative cost.

### 1. Why an integer score decides the denominator of a rational chart

First suppose the normalized chart has a parametrization
\[
 G=A(h,l)/B(h,l),\qquad u=S(h,l)/T(h,l)
\]
by pairs of coprime integral binary forms, homogeneous of the same degree in each pair, and of polynomial height. Both functions may be assumed nonconstant. A rational parameter is written in signed primitive integers \((h,l)\); its height is **not needed** for the next divisor step. For same-degree coprime forms \(A,B\), the common divisor of their evaluations at a primitive pair divides the nonzero binary resultant. Indeed Sylvester adjugate identities put \(\mathrm{Res}(A,B)h^{2d-1}\) and \(\mathrm{Res}(A,B)l^{2d-1}\) in the ideal \((A,B)\) (for degree \(d\)); no prime divides both primitive coordinates. Since the actual \(G\) is integral,
\[
    0\ne B(h,l)\mid\mathrm{Res}(A,B),\qquad
    \gcd(S(h,l),T(h,l))\mid |\mathrm{Res}(S,T)|.
\]
Both resultants are fixed per \(C\) and bounded by a fixed power of \(M\). Independently \(\gcd(j,r)\mid C\) because \(j\mid G\), \(r\mid G-C\). Thus all actual \((j,r)\) lie on images
\[
   \{(j,r)=c(S(h,l),T(h,l)): B(h,l)=b\},
\]
where \(b,c\) range over only \(L\) choices (including the common sign). For each nonzero \(b\), \(B(h,l)=b\) is a genuine affine curve since \(B\) is nonconstant homogeneous. Its polynomial image is contained in a nonzero plane-curve equation of bounded degree, by dimension and Bézout (a point image is harmless). This avoids counting integer points on the parameter curve, or assuming a binary Thue form is irreducible. The [actual-gap adaptive hypersurface bound, §1](algebraic-length-hypersurface-cuts.md) prices each bounded-degree curve in \((j,r)\) at \(Ln\) **per fixed nonzero subtotal \(C\)**: the proof exposes one actual endpoint and a nonzero resultant, and its scalar exceptional rows already have the same bound. It is independent of the chosen coefficients. This proves the claim on the rational parameter image. For a birational parametrization each rational smooth point has a rational preimage. The boundedly many singular points each have fixed \(G\) and hence \(L\) true row lifts. No rational-point surjectivity of an arbitrary nonbirational map is used.

### 2. Removing any supplied height or parametrization on the characteristic-zero curve

Here are details to make the exact assertion uniform in the curve, including when it was chosen over the complex numbers. View it in \(\mathbb P^1\times\mathbb P^1\) and use the fixed bidegree. Unless there are more than a sufficiently large constant (depending on the degree bound) of different physical rational points, the two binary divisor bounds already price all such points. Otherwise, its defining bihomogeneous equation is unique up to scaling in that bidegree amongst equations through the physical points: two nonproportional ones would have bounded intersection there by Bézout, since the given irreducible curve is not a common component. Integer monomial evaluations at \(([G:1],[j:r])\) have polynomial height, so kernel minors give a primitive polynomial-height integral implicit equation \(F\). The arithmetic genus bound leaves three distinct smooth rational physical points. Their integer data are polynomial height.

The normalization of this geometrically rational \(\mathbb Q\)-curve is then a smooth genus-zero curve with a rational point, hence \(\mathbb P^1_\mathbb Q\). To see that a polynomial-height parametrization *really exists*, require those three smooth points to occur at \(0,1,\infty\), respectively. Let the two pair degrees of the binary forms be the two actual (positive) degrees of the coordinate projections on the normalization, bounded by the bidegree. Impose the coefficient identities \(F(A,B;S,T)\equiv0\), the three evaluations, nonzero resultants, and normalization of one nonzero coefficient in each pair to 1. Resultant nonvanishing can be written with one inverse variable each. These are polynomial equations of **fixed** degrees and in a fixed number of unknowns with polynomial-height coefficients. Any solution gives a genuine morphism, and its degree to the normalization must be one: composing with either nonconstant coordinate projection multiplies degrees, and the two stipulated degrees are the degrees on the normalization itself. The three marked smooth values therefore determine the morphism uniquely; each pair normalization fixes its scalar. One of the finitely many coefficient charts contains the solution. Its coordinates are rational and have polynomial height. For the last assertion one may perform elimination in this zero-dimensional system: a Gröbner basis in a fixed variable order has a degree bound depending only on the number of unknowns and input degree; the bounded-degree elimination/linear algebra uses minors of fixed-order coefficient matrices, all of polynomial height. Equivalently a fixed-variable triangular elimination produces nonzero univariate annihilators of polynomial height for the isolated coordinates, followed by the rational-root theorem. Clearing denominators now gives the two pairs of polynomial-height integral binary forms used above.

### 3. Which reductions, even outside genus zero, does this pay?

For a nonzero integral template \(F(G,u)=\sum_{i=0}^d f_i(G)u^i\), its homogenized physical evaluation \(r^d F(G,j/r)\) is an integer of polynomial height. Each true \(E\) off the exact curve admits only \(L\) primes dividing it, then at most \(R\) genuine \(F\)-shore partners per such prime. Summing over at most \(n^4\) actual rows gives the second term in B. For rows on the curve use A and sum over their actual partners. This argument is about the exact same marked edges; it does not count each of the \(p\) residue levels or invoke uniformity of a large-sieve error.

For **any genus**, the same A and B conclusion is elementary if either \(f_0(0)\ne0\) or \(f_d(C)\ne0\), for the given primitive polynomial-height template. In lowest terms write \(j/r=J/K\). Integer divisibility gives \(J\mid f_0(G)\), \(K\mid f_d(G)\), and \(J\mid G,\ K\mid G-C\). Hence \(J\mid f_0(0)\) or \(K\mid f_d(C)\), respectively. With \(\gcd(j,r)\mid C\) this fixes the corresponding true gap to only \(L\) possibilities; each vertical or horizontal gap line costs \(Ln\) physical lifts. For high projective degree one can alternatively use [M. Walsh, *Bounded rational points on curves*](https://arxiv.org/abs/1308.0574): in the Segre embedding the physical point \([Gj:G r:j:r]\) has projective height \(O_f(M^4)\), so on an irreducible curve of Segre degree \(d\) the number of rational points is \(O_d(M^{8/d})\), each with at most \(L\) lifts. Thus for \(M\le n^{C_0}\), \(d\ge8C_0\) suffices for the same cost, regardless of genus. This last observation does not bound the remaining low-degree positive-genus curves through both basepoints.


### 4. A positive-genus gate at the stronger \(L\) cost per true \(C\)

Suppose the projection of the model to the integer \(G\) is quadratic, for example
\[
             a(G)u^2+b(G)u+c(G)=0,\qquad \Delta=b^2-4ac .
\]
Assume the squarefree polynomial part of \(\Delta\) has a squarefree degree-two factor over \(\mathbb Q\). That factor may be irreducible or the product of two different linear factors; equivalently it gives a rational pair of finite branch values of total degree two. Implicit coefficients are integral of polynomial height; all fixed-degree factors can likewise be taken primitive of polynomial height. Neither the full curve nor its Jacobian is required to be rational or split.

Every genuine rational \(u\) gives \((2a(G)u+b(G))^2=\Delta(G)\), the square of an **integer** since a rational square which is integral has integral square root. Values of \(G\) killing any nonzero polynomial coefficient or the square factor cost \(L\) directly, by degree and two binary divisor bounds. Write \(\Delta=c_0 H^2 Q V\), \(Q\) the chosen primitive separable quadratic, \(Q,V\) coprime, with nonzero integer constant \(c_0\). Outside the prime support of \(c_0\mathrm{Res}(Q,V)\) the two values \(Q(G),V(G)\) cannot share any prime, so the squarefree kernel of \(Q(G)\) is supported on that fixed integer. There are \(L\) possible signed squarefree integers \(d\) with \(Q(G)=d z^2\). For \(Q(X)=A X^2+B X+D\) every survivor satisfies
\[
             (2AG+B)^2-4Ad z^2=B^2-4AD\ne0.
\]
All coefficients and unknowns have polynomial height. If \(4Ad\) is a rational square this is a nonzero factor pair and costs \(L\). Otherwise form the quadratic integer \(2AG+B+z\sqrt{4Ad}\). Its principal ideal divides the ideal of the nonzero right-hand integer, giving divisor-many choices uniformly even in the varying quadratic field. For each ideal, generators of the specified norm in both embeddings of polynomial height differ by a unit: at most \(O(\log(2M))\) options in the real case (the logarithm of a nontrivial real quadratic unit outside roots of unity is bounded away from zero uniformly), and \(O(1)\) in the imaginary case. Thus only \(L\) true integers \(G\) and true quartets occur per \(C\). Exact-curve marked octets cost \(Ln^4\); reduction-only hits in B cost \(Ln^4(1+R)\). This also applies if a higher-degree model explicitly has such a quadratic intermediate over the \(G\)-line, with the intermediate coordinate a genuine rational function at the attained rational points of the template: remove its boundedly many exceptional places separately. The result does not assert a branch pair for every hyperelliptic cover.

One can sharpen the high-degree alternative anisotropically. Let \(d_G,d_u>0\) be the degrees of the coordinate projections on the normalized irreducible curve. Every Segre–Veronese embedding of type \((m,k)\), \(m,k\ge1\), gives height \(O_{f,m,k}(M^{3m+k})\) and curve degree \(m d_G+k d_u\). Walsh Theorem 1.1 applies in this (fixed) ambient dimension to yield a count of
\[
              O_{f,m,k,d}\big(M^{\,2(3m+k)/(m d_G+k d_u)}\big)
\]
different rational points. Taking a sufficiently large but fixed aspect ratio in either direction yields \(M^{\min(6/d_G,\,2/d_u)+\epsilon}\) for any fixed \(\epsilon>0\). In particular either \(d_G\ge6C_0\) or \(d_u\ge2C_0\) suffices for the target \(Ln\) per \(C\) if \(M\le n^{C_0}\), counting each point with its genuine binary-divisor multiplicity. This is not an estimate with fixed constants uniform in an unbounded template degree.

**Boundary of the result:** a distinct unrelated curve chosen separately after each hidden prime need not have a shared polynomial-height lift. Nor does this result prove that clustering of the two coordinates modulo the original primes forces a rational curve of either permitted type. Those are different assertions from the exact and arithmetic template escape proved here.
