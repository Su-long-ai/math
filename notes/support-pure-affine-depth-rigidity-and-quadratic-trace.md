# Clean pure-cube affine profiles necessarily have native depth three; quadratic profiles need not

This combines a structural classification of **actual exact polynomial profiles** with one finite low-depth opposite control. At a near-height native prime the classification makes the entire moving affine-profile mechanism in the [broad flags note](support-critical-height-broad-crossed-trace.md) payable by the [depth-three norm cut](support-whole-native-cube-depth-three-cut.md). It does not assert that every exceptional scalar row lies on an actual polynomial profile.

## 1. A clean affine profile cannot carry a prime of depth one or two

Let \(X_i(r)=a_i+b_i r\) have integral coefficients, signed \(\sigma=(+,-,-,+)\) (or any fixed signs), and suppose
\[
                     \sum_{i=1}^4\sigma_i X_i(r)^3=t\ne0
\]
as an exact integer polynomial identity. Mark a prime \(p>3\) with \(p\mid t\). Suppose for at least one admitted physical parameter the four slots are units with pairwise distinct unsigned score buckets \(\{\pm X_i(r)^3\bmod p\}\); this is the whole actual \(\pm\)-score trim, not merely raw-root distinction.

Write the four homogenous binary forms \(L_i=a_i S+b_i R\) after reduction modulo \(p\), none identically zero by the unit condition. Their signed cube identity is \(\sum_i\sigma_i L_i^3=0\). Group the forms by proportionality in \(\mathbb P^1\). Cubes of at most four nonproportional binary forms are linearly independent over the algebraic closure: a linear change avoids infinity for these finitely many forms, after which the first \(k\) of the four coefficients form a Vandermonde matrix for \(k\le4\), times unit binomial factors in characteristic \(>3\). Thus each class has at least two slots under the identity. If there are at least two classes, exactly two two-slot classes occur, and each forces equality up to sign of the two actual cubic scores at **every** parameter. This contradicts the clean observation.

Consequently all four forms are proportional over \(\mathbb F_p\). If at least one slope is nonzero modulo \(p\), their common form has a finite root \(r_*\in\mathbb F_p\). Evaluate the *integer* identity at any integer lift of \(r_*\): all four coordinates are divisible by \(p\), hence \(p^3\mid t\). If all slopes reduce to zero, each slot is constant modulo \(p\). On a globally residue-injective actual support there is at most one physical four-root record from the line, or no record; for a nonconstant actual line there is at most one admitted actual parameter. With bounded raw residue multiplicity \(B_0\), using a single nonconstant actual coordinate gives at most \(B_0\) parameters. Different lines can of course have different such constant residues; the conclusion is about a repeated profile, not a total bound for arbitrary lines.

This gives an honest dichotomy: no polynomial affine profile provides many same-level physical partners at depth at most two on the whole clean support. If the supplier uses \(\pm\)-cleaning, the p selection can preserve it by the same prime-average attachment of nonzero true sums and differences; it is not a consequence of raw-coordinate injectivity alone at split primes.

A related observation holds for **any degree**. If four integral polynomial profiles with the same exact signed constant identity have a common finite zero over \(\overline{\mathbb F}_p\), then \(p^3\mid t\). Indeed let \(f\) be the monic minimal polynomial of the common root over \(\mathbb F_p\), lift it monically to \(\tilde f\in\mathbb Z[Z]\), and evaluate the four profiles at \(Z\) in the finite free abelian ring \(\mathbb Z[Z]/(\tilde f)\). Each evaluated element belongs to \(p\) times this ring, so the identity puts \(t\cdot1\) in \(p^3\) times the ring. Its explicit monic basis includes \(1\), hence \(p^3\mid t\). No common finite root is forced for higher-degree profiles merely by the existence of the level identity.

## 2. A true quadratic depth-one family and genuine distinct second marks

An exact example with no such common root arises by changing to the other rational asymptotic direction of the A08 affine identity. Let
\[
   F(u,v,w)=\sum_{i=1}^4\sigma_i u_i v_i w_i,
\]
and take the integer vectors
\[
\begin{split}
 v&=(289,78,2809,2808),\\
 a&=(5661696,10893168,54336,2808),\\
 b&=(-1388979920,2671507878,-17675048,-913419).
\end{split}
\]
They satisfy
\[
 F(v,v,v)=F(v,v,a)=F(v,a,a)=F(v,v,b)=F(v,b,b)=0,\qquad
 G=F(v,a,b)\ne0.
\]
Put \(U=3F(a,a,b)\), \(W=3F(a,b,b)\), \(C=F(b,b,b)\), \(S=-6G>0\). Expansion shows that
\[
             a+r b+v(U+Wr+Cr^2)/S
\]
has signed cubic score \(F(a,a,a)\) **identically**. The cubic expansion subtracting the constant simplifies to \(r(U+Wr+Cr^2+6G\,\rho)\) before substituting \(\rho=(U+Wr+Cr^2)/S\). Negate and scale the whole profile by \(S/D\), with \(D=4854489003\); its four coordinates are then actual integer quadratics
\[
            X_i(r)=\frac{-S a_i-S b_i r-v_i(U+Wr+Cr^2)}{D}.
\]
The numerator coefficients are all divisible by \(D\); the formula does not require \(D\mid S\). Each \(X_i\) is positive for all chosen positive integer parameters. Because \(a,b,v\) are independent and \(C\ne0\), the vector coefficient span has dimension three: this is not a change of parameter on an affine line. The same nonzero cubic constant \(t=-(S/D)^3F(a,a,a)\) is checked coefficientwise by the regression. At the prime \(p=2887\), \(p\nmid S D\) and \(v_p(F(a,a,a))=1\), so the actual native depth is **one**. This prime is split; actual \(\pm\) score injection and derivative injection must be checked, not inferred from raw residues.

To return to true OT, take the first profile at \(r=4\) and write the two native chords for each moving profile **after swapping the two positive slots**, as in the [broad crossed flags fixture](support-broad-crossed-flags-good-trace.md). Direct exact enumeration gives 830 eligible finite moving (parameter, switched prime) choices; the reproducible selection keeps 17 records in a true original 72-root source, with independent switched primes
\[
 1307,1319,1409,1439,1451,1523,1559,1613,1667,1871,1973,2003,2099,2207,2213,2273,2339.
\]
Each recorded atom has the same **fixed first physical block**, exact \(t\), eight distinct positive roots, the original frozen integer inequalities and forbidden positive-triple test, both genuine axes with \(p\mid t\), \(p\nmid u\), \(q\mid u\), \(q\nmid t\), and full-clean root buckets against the whole original source at its two actual primes. The original four row populations are at most eight times their pads. Each of the four crossed phase-coordinate projections is injective across the 17 records while all have one true quadratic character vector \((+,-,+,+)\) at \(p\).

This is a **finite actual low-depth diagnostic**, not an asymptotic critical-height family, a new sixth/eighth estimate, or an obstruction specific to a true superlinear branch. In particular this quadratic one-parameter profile is still seen by the [adaptive algebraic flag-curve cutoff](support-adaptive-crossed-flag-curve-cut.md). Its role is to show that the clean affine classification and high-depth norm deletion do not automatically extend to degree two, even for genuine original OT atoms with coherent crossed signs.

[Exact reproduction](../experiments/check_support_depth_one_quadratic_trace.py) computes the entire original physical source and all of the above tests, without assuming identities at a sample of parameters.
