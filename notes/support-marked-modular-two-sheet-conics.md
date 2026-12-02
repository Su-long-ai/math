# Two-sheet modular charts are ubiquitous on actual marked cubic rows

This is an obstruction, not a main bound. The [single-sheet modular chart cutoff](support-modular-graph-section-deletion.md) does **not** extend merely by asking for degree-two projection, even degree two along **all three** physical axes. On the native prime mark, the missing fourth true root itself constructs such a chart at almost every marked row, after allowable deletions at the original \(n^5M^\eta\) scale.

Use the normalized non-pure cubic \(f(T)=T^3+\kappa T\), \(\kappa\ne0\), genuine balanced row
\[
 u=f(a)+f(b)-f(c)-f(d)\ne0,\qquad k=f(a)+f(b)-f(c),
\]
and prime \(p\mid u\) with injective reduction on the actual normalized root support (bounded residue multiplicity is enough). Work at a good \(p\) away from \(6\kappa\) and the discriminants of the fixed-score pencil as necessary. The surface is \(f(X)+f(Y)=f(z)+k=h(z)\), with \(X=a,Y=b,z=c\), and with signed projective coordinates \([X:Y:-z:W]\). All the assertions about charts until the counting deletion concern identities in the residue field, not rational lifts to the integers.

## 1. A residual conic supplied by the actual fourth root

Modulo \(p\), \(\gamma=-d\) is a genuine root of \(h\), because \(h(-d)=u\). Thus \(S\) has the cancellation line \(X+Y=0,z=\gamma W\), defined over \(\mathbb F_p\). Put \(s=a+b\), \(t=c+d\). When \(s,t\ne0\bmod p\), let \(\lambda=s/t\bmod p\). The plane \(X+Y=\lambda(z-\gamma W)\) passes through the actual triple and contains that cancellation line. In affine coordinates with \(v=X-Y\), dividing out the known line gives the residual conic
\[
       3\lambda v^2
       =4(z^2+\gamma z+\gamma^2+\kappa)
          -\lambda^3(z-\gamma)^2-4\kappa\lambda .
\]
Indeed \(h(z)=(z-\gamma)(z^2+\gamma z+\gamma^2+\kappa)\), and \(4(f(X)+f(Y))=(X+Y)((X+Y)^2+3(X-Y)^2+4\kappa)\). Since the actual \(z=c\) is not \(\gamma\), the actual triple lies on the residual conic itself. Its homogeneous discriminant test is
\[
       16(\lambda-1)
       \big[3\gamma^2(\lambda^2+\lambda+1)+\kappa(4-\lambda^3)\big]\ne0:
\]
this is the discriminant of the displayed quadratic in \(z\) and the homogenizing coordinate, with the independent \(v^2\) coefficient a unit. When this holds, the conic is geometrically smooth, and hence it is rational over \(\mathbb F_p\) because it contains the specified actual point. This does not assert that the conic has an arithmetically comparable rational lift to \(\mathbb Q\); in general the corresponding cancellation line is not rational over \(\mathbb Q\).

The conic has degree two over **each** physical axis when additionally \(\lambda^3\ne1\). For \(z\), the plane \(X+Y=\lambda(z-\gamma W)\) meets the axis base line \(z=W=0\) only at \(O=[1:-1:0:0]\), and the residual conic misses \(O\) since its \(v^2\) coefficient is \(3\lambda\ne0\). For \(X\), a point over its base pencil would have \(X=W=0\), \(Y=\lambda z\), \(v=-\lambda z\); the conic equation forces \(3\lambda^3=4-\lambda^3\), hence \(\lambda^3=1\). The same holds for \(Y\). In the absence of those basepoints all three projections are basepoint-free degree-two pencils on the smooth conic.

## 2. Failure of this generic cover is already payable

The exceptional locus \(s t=0\), \(\lambda^3=1\), or zero discriminant is removable at the original \(O_\eta(M^\eta n^5)\) eighth scale. Here one needs a **single integer cut** in the first three true variables, before the fourth variable is chosen. Set
\[
 Q(D)=f(D)-k,\qquad t_D=c+D,\qquad
 J(D)=3D^2 t_D(s^2+s t_D+t_D^2)+\kappa(4t_D^3-s^3).
\]
All exceptional marks, apart from the fixed-coefficient and smoothness exclusions, divide
\[
   s\,
   \operatorname{Res}_D(Q(D),t_D)\,
   \operatorname{Res}_D(Q(D),s^3-t_D^3)\,
   \operatorname{Res}_D(Q(D),J(D)).
\]
This follows because \(Q(d)\equiv0\bmod p\), and \(J(d)\) is the nontrivial discriminant bracket multiplied by \(t^3\). The factor \(\lambda-1\) is already covered by the cube condition. These are bounded-degree polynomial-height integer polynomials in the actual triple.

The product is nonzero as a polynomial at every fixed \(\kappa\ne0\). To see it in characteristic zero, specialize \(a=b=r,c=0\) and let positive integers \(r\) grow. With \(D=r\mu\), the roots of \(Q/r^3\) approach the three roots of \(\mu^3=2\). None tends to zero or to any root of \(\mu^3=8\), excluding the first two resultant zeroes for large \(r\). At such a root the leading term of \(J/r^5\) approaches
\[
                 6(4+2\mu+\mu^2)\ne0,
\]
since a root of \(4+2\mu+\mu^2\) is \(2\zeta\) or \(2\zeta^2\) and has cube \(8\). Thus every factor is nonzero for large \(r\). Multiplying by \(6\kappa\) and the finite bad-fibre score factors keeps the product nonzero. For a true triple with nonzero value this leaves only divisor-many marks, and for each mark \(f(d)=k\bmod p\) leaves at most \(O(1)\) actual \(d\)'s by root injectivity. Exact-zero values of the polynomial cost \(O(n^2)\) first triples, with \(n\) possible actual fourth roots and divisor-many marks from their nonzero exact \(u\). Thus the failure set has \(O_\eta(M^\eta n^3)\) marked rows. The usual \(O_\eta(M^\eta n^2)\) exact same-\(u\) completion bound gives the claimed original eighth scale.

Consequently, on the residual after a valid generic trim, the mere existence of a rational conic of simultaneous projection degrees \((2,2,2)\) holds on **all** these native marked rows. It gives no power saving by itself. A meaningful inverse must impose something more, such as a common true lift, a constrained pencil label or a shared arithmetic cofactor, not just the residue-sheet degrees and rationality.

## 3. A genuine depth-one marked fixture

For \(\kappa=1\), actual roots \((a,b,c,d)=(1,17,2,6)\) give \(u=4700\), \(k=4922\), and a genuine mark \(p=47\) with \(p\parallel u\). All four physical residues are distinct; \(s=18\), \(t=8\), \(\lambda=14\bmod 47\), \(\gamma=41\bmod 47\), with discriminant \(3\bmod47\) and \(\lambda^3\ne1\bmod47\). Here \(h\) has just the actual root \(\gamma\), while \(g\) splits; thus the modular pencil is even in the [marked rank-one case](support-uniform-full-line-galois.md#4-unmarked-rank-zero-primes-versus-marked-rank-one-generators). The conic exists despite that single-sheet rigidity. This is a diagnostic fixture, not an asymptotic high-energy counterexample.

[Exact regression](../experiments/check_support_marked_two_sheet_conic.py) verifies the conic factorization, discriminant and marked fixture.
