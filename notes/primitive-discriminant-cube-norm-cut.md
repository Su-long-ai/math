# Primitive square classes that cut a fixed two-coordinate tag

This is a conditional marked **upper**, for pure cubes. It combines
the anchored discriminants of
[the genuine three-tag slice](three-tag-paired-discriminant-cuts.md)
with the supplied norm/encoded tag of
[the Gaussian and real algebraic phase](gaussian-cofactor-singleton.md)
or [the tiny rational phase](short-shear-cofactor-prime-mean.md).
It does not force the required square class.

Use \(C_s=x_s^2+x_s y_s+y_s^2>0\), \(H=x_s-y_s\ne0\), \(S=x_s+y_s>0\), \(V_s=H C_s\) for an actual positive chord, and let \(d\ne0\) be the exact signed cubic subtotal. Put
\[
       E_s(d)=4C_s^3-(H C_s+d)^2.
\]
Fix any positive squarefree \(e\) with the following two properties:
the maximal imaginary quadratic order of \(\mathbb Q(\sqrt{-e})\)
has no ideal class of order three, and cubing is surjective on
its units. The second condition holds for every such \(e\ne3\).
In particular the ordinary square class \(e=1\) is allowed
(Gaussian integers). The coefficient height of an attainable
\(e\) is polynomial in \(M\). Assume the exact marked conditions
\[
             E_s(d)=e y^2\ne0,\qquad \gcd(C_s,d)=1.         \tag{1}
\]

## 1. A divisor-sized outer completion at fixed \(H,d,e\)

For any supplied \(H,d,e\), the number of actual chords \(s\)
obeying (1) is \(O_\eta(M^\eta)\), uniformly. Therefore, for
each such chord, a last true nonzero score \(V_4=V_s+d\)
can also be lifted in divisor-many ways.

To prove it, put \(u=H C_s+d\) and consider
\(\alpha=(u+y\sqrt{-e})/2\). The equality \(u^2+e y^2=4C_s^3\)
makes \(\alpha\) an algebraic integer. If \(e\equiv3\pmod4\),
\(u,y\) have the same parity; otherwise modulo 4 forces
both even. Its norm is \(C_s^3\). The ideals of \(\alpha\)
and \(\overline\alpha\) are relatively prime: a common prime
ideal would lie over a rational prime dividing both
\(\alpha+\overline\alpha=u\) and \(C_s^3\), contrary to
\(\gcd(u,C_s)=\gcd(d,C_s)=1\).
As \((\alpha)(\overline\alpha)=(C_s)^3\), unique
prime-ideal factorization gives \((\alpha)=\mathfrak b^3\)
for an integral ideal. Its class has cube one, hence
\(\mathfrak b=(\beta)\) by the premise. Absorb the unit into
\(\beta\) using the unit premise, so \(\alpha=\beta^3\).
This part can also be replaced directly by the assumption
that \(\alpha\) is a cube; for example this permits a
specified Eisenstein unit branch even though not all its
units are cubes. A cube *ideal* alone is insufficient in
that case.

Write \(\beta=(a+b\sqrt{-e})/2\) with integer \(a,b\).
Taking norms and real parts gives
\[
                  4C_s=a^2+e b^2,\qquad
                  4d=a^3-Ha^2-e(3a+H)b^2.                \tag{2}
\]
In particular \(3a+H\) divides the fixed integer
\(-4(H^3+27d)\): multiply \(a^3-Ha^2-4d\) by \(27\)
and evaluate the resulting integer polynomial in \(3a\)
at \(-H\). If that fixed integer is nonzero, there are
divisor-many \(a\)'s, each fixes \(b^2\), and then (2)
fixes \(C_s\) with at most two actual lifts at known \(H\).

For completeness suppose \(d=-H^3/27\), so \(H\) is
divisible by three. If \(3a+H=0\), the remaining exact
cofactor identity is
\[
                e b^2-3S^2=8H^2/9\ne0.
\]
Multiply by \(e\) and use the nonzero quadratic norm
bound (or factor the two squares if \(3e\) is a square).
For \(3a+H\ne0\), factor
\(a^3-Ha^2+4H^3/27=(a+H/3)(a-2H/3)^2\).
Thus \(3e b^2=(a-2H/3)^2\). For squarefree \(e\ne3\)
this forces \(b=0\) and \(a=2H/3\).
For the optional exact-cube branch at \(e=3\),
substitute the two possible linear choices of \(b\) into
\(a^2+3b^2=H^2+3S^2\), obtaining
\[
                    (6a-H)^2-(9S)^2=24H^2\ne0,
\]
again divisor-sized. This covers all resonances in the pure
cube proof. There is no appeal to a generic bound for
integral points of a six-degree discriminant surface.

For a depressed cubic with nonzero linear coefficient, the correct
discriminant is \(4(C_s-k)C_s^2-(H C_s+d)^2\). The analogous
quadratic norm is not a perfect cube of \(C_s\); the argument
above does not carry over simply by completing the square.

## 2. A first-scale bound per supplied exact Gaussian or encoded tag

On the true all-eight-distinct branch additionally remove
\(h_2=H\) at absolute \(O(M^\eta n^4)\) cost, as in the
ordinary-gap note. Fix a supplied exact Gaussian tag
\(N=(d-H(C_1-C_2))^2+(Hh_1)^2\), or the encoded tag
\(\tau=B(d-H(C_1-C_2))-H h_1\) with \(B>2\max|Hh_1|\).
The tag gives divisor-many \((u_0,v_0)\) with
\(u_0=d-H(C_1-C_2)\), \(v_0=Hh_1\ne0\)
(unique in the encoded case). Enumerate the divisor-many
signed \((H,h_1)\) giving \(v_0\) and choose the first actual
chord, at most \(n\) ways at fixed \(h_1\). The nonzero row
\[
             (h_2-H)C_2=(h_1-H)C_1-u_0
\]
gives divisor-many second chords, and fixes the exact \(d\).
For each supplied admissible square class \(e\) (possibly
computed from the known \(H,d\) and the first two actual
chords), the divisor-sized result of §1 now completes the
last two actual chords subject to (1). A list of at most \(J\)
allowed \(e\)'s per such exposure therefore costs
\[
                            O_\eta(M^\eta J n)
\]
per supplied norm/encoded tag, rather than the generic
\(O_\eta(M^\eta n^2)\) on this distinct-root branch.
If one gives a list of ratio classes \(E_1(d)/E_s(d)\)
at the same stage, \(E_1(d)\) is already known, and the
same result applies whenever the inferred \(e\) is
admissible and (1) holds. Poles are handled separately
in the paired-discriminant note.

An [exact finite regression](../experiments/primitive_discriminant_cube_norm_checks.py)
checks a genuinely eight-distinct positive witness in the ordinary
square class and a nonempty resonant chord in the class \(e=2\).

This first-scale bound concerns a declared **global** square class
and relative coprimality. The genuine cofactor grid tests only give
local Legendre constraints at chosen primes, not (1); fixed \(e\)
or any such short list is not forced. The arithmetic saving is
a genuine upper for these joint markings, not a proof of the
unrestricted eighth-moment estimate.
