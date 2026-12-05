# Native line-complex tests: complete spreads, regular overlap, and Betten–Walker overlap

This follows the [actual projectively skew reduction](https://github.com/Su-long-ai/math/blob/4b467b7d94d18bd45d27c8f78cdb2fa837fc207b/notes/support-horizontal-partial-spreads.md). It rules out **complete** spreads in the entire literal line complex, and bounds by \(O(q)\) their overlap with *any projective conjugate* of a regular or Betten–Walker spread. It does **not** give a power-gap bound for an arbitrary \(q^{2-\eta}\) partial spread. A maximal partial spread (not extendable by another line) is also not automatically a complete spread. This is an actual finite-field obstruction/test, not a solution of the original scalar problem.

Work over the actual odd prime field \(q>8\) and fixed nonzero native test \(h\). Use Klein coordinates \((a,b,c,d,e,f)\) corresponding to exterior coordinates \(01,02,03,12,13,23\). The Klein equation is \(\mathscr K=af-be+cd=0\). From the actual line \((\lambda,\ g-\lambda j,\ \lambda jk-hk)\) its Plücker point is
\[
                  (1,-j,jk,-g,hk,(g-h)jk).
\]
Thus the entire native congruence, before placing it on any carrier \(F\), is contained in the line complex
\[
                 \mathscr K=\mathscr Q_h=0,\qquad
                 \mathscr Q_h=hac+be .
\]
No division by the actual test has been used at a bad \(q\); \(h\) is assumed a unit at the measuring field.

## 1. Every complete spread is excluded, by only a linear deficit

In the chart \(a=1\) one can write all the lines of the complex in the above form, also allowing zero gaps. Unit \(j,k\) give directions at infinity \((0,1,-j,jk)\), of which there are \((q-1)^2\). Pairwise skew lines cannot share their infinity point. Among affine-chart lines with \(j=0\), all share the same fixed infinity point; amongst those with \(k=0\), all are contained in the same plane with third affine coordinate zero. These contribute at most two lines in total to a skew family.

At \(a=0\), the two equations imply \(be=cd=0\). Its lines lie in a union of four linear Klein plane classes: lines in \(X_0=0\), those in \(X_1=0\), those through the coordinate point \(e_2\), and those through \(e_3\) (verify by the four choices \(b=c=0,\ e=d=0,\ e=c=0,\ b=d=0\)). Each class contributes at most one skew line. Hence any projectively skew subset in the **whole** line complex has size at most
\[
                           (q-1)^2+6.
\]
A complete spread of \(\mathrm{PG}(3,q)\) has \(q^2+1\) lines, so is impossible here. The difference is only \(O(q)\) on the \(q^2\) scale. In particular it does not pay the actual \(q^{2-\eta}\) lower supplied by the intrinsic sieve.

## 2. Regular spreads meet this complex in only \(O(q)\) lines

The Klein image of a regular spread is an elliptic quadric section in a four-dimensional vector subspace \(W\), i.e. the restriction \(\mathscr K|_W\) is nondegenerate of Witt index one. If \(\mathscr Q_h|_W\) is not proportional to \(\mathscr K|_W\), the intersection is a curve of bounded degree and has \(O(q)\) rational points. This is the elementary bounded-degree curve point bound, e.g. by plane projection and Bézout; no equidistribution in the original arithmetic set has been assumed.

We show the proportional case is impossible in every projective coordinate system of the regular spread. It would make \(W\) totally isotropic for
\[
 \mathscr Q_h-\lambda\mathscr K
       =hac+(1+\lambda)be-\lambda af-\lambda cd .
\]
At \(\lambda\ne0,-1\) the form has rank six, so maximal isotropic vector dimension at most three. At \(\lambda=0\) the radical is \(\langle d,f\rangle\) and the quotient is split of rank four. A four-dimensional totally isotropic \(W\) must contain this entire radical. It is a two-dimensional isotropic space also for \(\mathscr K\), excluding an elliptic section. At \(\lambda=-1\), the radical is \(\langle b,e\rangle\); the remaining form \(hac+af+cd\) is again split of rank four (replace \(f\) by \(f+hc\)). Thus \(W\) contains \(\langle b,e\rangle\), a \(\mathscr K\)-hyperbolic plane, and its complementary two-space in \((a,c,d,f)\) is orthogonal to it for \(\mathscr K\). On that two-space \(\mathscr K=-hac\), which always has a nonzero isotropic vector. If the restriction is nondegenerate it has Witt index at least two, and if degenerate it is not elliptic anyway. This proves the \(O(q)\) overlap assertion.

In particular a PG(3,\(q\)) translation spread coming from a semifield over a **prime** field supplies no counterfamily: the associated semifield with identity is two-dimensional over its prime field, and with basis \(1,x\) its entire bilinear multiplication is determined by \(x^2\) and is therefore associative and commutative. This is a field, giving the usual regular spread. The translation-ovoid/semifield-spread identification is the one recalled in [Bartoli–Durante–Grimaldi, introduction](https://link.springer.com/article/10.1007/s10801-024-01365-4).

## 3. Betten–Walker spreads also meet it in only \(O(q)\) lines

Use the genuine two-parameter proper osculating tangents from [Havlicek–Riesinger, Theorem 3.3 and formula (14)](https://arxiv.org/pdf/1304.0231). Their Klein coordinates in the above order before any projective conjugation are
\[
   (1,\ 3u,\ v,\ 3u^2-v,\ u^3,\ 3u^4-3u^2v+v^2).
\]
The other spread line is a single point of the Klein quadric for this count. The quadrics vanishing identically on the polynomial parametrization are exactly the span of \(\mathscr K\) and their three quadrics
\[
 R_1=3a(c+d)-b^2,\qquad
 R_2=3be-(c+d)^2,\qquad
 R_3=9ae-b(c+d).
\]
Besides their direct vanishing, one can verify equality of the dimension by a fixed integer minor. Substitute the six displayed coordinates into the 21 degree-two monomials in \(a,b,c,d,e,f\). The \(17\times17\) coefficient submatrix in the following column and row orders has determinant \(-2\cdot3^{12}\):
\[
\begin{split}
 &(aa,ab,ac,ad,ae,af,bc,be,bf,cc,ce,cf,de,df,ee,ef,ff),\\
 & (1,u,v,u^2,u^3,u^4,uv,v^2,u^5,u^2v,u^3v,u^4v,uv^2,u^2v^2,u^6,u^7,u^8).
\end{split}
\]
Thus this quadratic ideal calculation holds uniformly in characteristic not two or three. It does not assume that a set-theoretic presentation in the source paper already describes the quadratic ideal.

Now consider the endomorphism \(\mathscr K^{-1}R\) for a pencil member \(R\), using symmetric bilinear forms. In the coordinate order \((a,b,c+d,e,f,c-d)\), the contributions from \(R_1,R_3\) are strictly lower triangular; \(R_2\) has diagonal \((0,-3,-4,-3,0,0)\). Hence for \(R=\lambda\mathscr K+\alpha R_1+\beta R_2+\gamma R_3\), its endomorphism has one distinct eigenvalue if \(\beta=0\), and three if \(\beta\ne0\) (their multiplicities are \(3,2,1\)). In contrast, \(\mathscr K^{-1}\mathscr Q_h\) has **two** distinct eigenvalues, \(0\) and \(-1\), of multiplicities 4 and 2, directly from the native pencil above. An ambient projectivity acts on Klein coordinates by a similitude of \(\mathscr K\), so on this endomorphism it gives similarity up to a nonzero common scalar; the number of distinct eigenvalues is invariant. Thus no projective conjugate of the proper-osculating family is contained in \(\mathscr Q_h\). The argument works for any Klein similitude, so also for the dual interpretation of the same family. 

For any such conjugate, pulling \(\mathscr Q_h\) back to the displayed two-parameter polynomial parametrization gives a **nonzero** polynomial of total degree at most eight. It vanishes on at most \(8q\) parameter pairs over \(\mathbb F_q\) by the elementary polynomial grid zero bound. Including the one other spread line proves the asserted \(O(q)\) overlap even when we are only offered a large subset of that particular spread. The primary theorem supplies the actual BW spread in appropriate characteristics; our calculation does not claim all algebraic spreads, or all partial spreads, are BW or regular.

## What remains

These tests exclude the two named structured models even as parents of a polynomial-density partial spread on the literal complex. They do not classify the **arbitrary** large partial spread on a bounded-degree row carrier from the intrinsic sieve, nor show that it extends to any complete spread. In particular no theorem classifying complete low-degree ovoid graphs with an a priori full \(q^2\) domain can be applied automatically to the sparse physical graph of \(g\) over \((j,k)\). A power-gap bound for those partial spreads, or an independent true root/prime pricing argument, is still required.

[Regression](../experiments/check_support_native_klein_complex_spreads.js) checks the fixed quadratic minor, the exact pencil matrices, and the affine/boundary line split. No classification theorem for arbitrary projective partial spreads is being simulated.
