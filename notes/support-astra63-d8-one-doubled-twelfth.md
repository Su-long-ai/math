# Class eight with a unique doubled twelfth

**Supplied-cut exclusion below the twelfth threshold, not a scalar
bound.** Use the degree cap and genuine Stein pencils in
[the class-nine/ten companion](support-astra63-d9-d10-stationary-twelfth-footprints.md).
Assume class eight with exactly one doubled twelfth head \(i\) (order
zero), after the genus-zero quadratic payment. Other heads are
\(j,k,\ell\). The movable classes and sum-of-orders bound give
\((v_i,v_j,v_k,v_\ell)=(0,2,2,4)\) or \((0,2,2,2)\), up to
permutation. In the first the fixed boundary on \(E_i\) is
\(X_jX_kX_\ell^2\); a simple coordinate triple for either
doubled-ninth head \(j,k\) gives odd pole degree \(12-3=9\),
contradiction.

In the second write \(S_i=X_jX_kX_\ell\), \(S=\sum X_h\), and
\(P_8=S_i^2 Q_2\). The first normal at \(i\) is constant,
hence its fixed quartic boundary is \(S_i\) times a rational
linear section on \(E_i\) (even divisor and no rational
two-torsion on the Fermat elliptic curve). The simple-triple
parity at all other three quadratic heads forces that line
to hit all three triples. A rational line hitting a nonreal
flex contains its conjugate and is then the coordinate line,
missing the other triples. Thus the line is \(S|E_i\).
At all three rational flexes the true \(i\)-quartic must be
singular: at boundary order two a smooth point gives one odd
pole, the nonreal flex pair contributes even degree, and the
boundary poles outside the triple total ten. Its two conjugate
quartics are singular there; with constant scalar their
product implies local order at least four after \(X_i=x_it\).
Thus at each such flex \(Q_2\)'s first \(X_i\)-normal
along \(S_i=0\) vanishes. Explicitly, write
\(Q_2=S^2+X_i L_1\) from its \(E_i\) restriction; the term
\(S_i^2 X_i L_1\) would have local order three if \(L_1\)
did not vanish at the flex. The three points span the
line \(S|E_i=0\). Hence \(Q_2\) lies in the span of
\(S^2,X_iS,X_i^2\).

In fact \(Q_2=\mathcal L^2\), \(\mathcal L=S+\rho X_i\).
At an unramified \(B_i\) the two normalized fixed-boundary
quartics have growth at least four and sum eight, so their
leading factors both have degree four. At each nonreal
coordinate flex on \(E_i\), both restrict with simple order,
and their product locally has only the double corresponding
coordinate divisor. Thus the two factors are \(S_i\) times
the two linear factors of \(Q_2\). The anti difference is
divisible by \(X_i^{\deg\Delta_i/2}\) with \(\deg\Delta_i/2\ge2\),
so those linear factors cannot differ by a nonzero multiple
of \(X_i\). If \(B_i\) ramifies, the invariant polynomial
has integer degree and anti half-integer degree; the constant
norm of degree eight forces the top to be an invariant square.
In all cases set \(A=S_i\mathcal L\).

The actual \(i\)-quartic's simple poles at nonreal flexes
exclude ramification at infinity for each other \(B_j\).
At a noninvariant elliptic boundary of a doubled ninth \(j\),
normalize its two infinity factors as in
[the noninvariant eighth proof](../checkpoints/original-d8-noninvariant-elliptic-boundary-divisors.md).
Their order is four and \(X_j\)-order one, so the two cubic
leading boundary sections have product \(X_k^2 X_\ell^2\mathcal L^2\).
Their pencil must have a fixed zero at the rational flex of
\(X_i=0\) on \(E_j\); otherwise the true generic cubic boundary
has no zero on that entire triple and the degree of raw \(x_i\)
is the odd number nine. In fact the nonreal points of this
triple are missed by both displayed top factors. If \(\rho\ne0\),
the plane section \(\mathcal L\) is geometrically integral:
a reducible Fermat plane contains a line, and its usual
coordinate-pair equations require \(1+\rho\in\mu_3\),
which is rational only for \(\rho=0\). Thus both top cubics
contain \(\mathcal L\) once to have that fixed flex. Their
remaining coordinate exponents either coincide, making
the involutions identical, or are \((0,2),(2,0)\).
In the latter case the middle coefficient
\((P_7/X_j)|E_j\) contains \(X_kX_\ell\) by the physical
normal orders, so evaluation at those triples kills both
non-diagonal middle coefficients. The discriminant is
\((a x^2+b x+c)^2-d\), \(d\ne0\), and the same factor
payment applies.

For \(\rho=0\), the line of \(S\) through the rational
\(X_i\)-flex must be shared by both leading cubics, hence occurs
once in each. Integer degree then forces two coordinate factors
(counting multiplicities) and three \(S\)-lines (counting
multiplicities) in each cubic: after the shared line the
total remaining line multiplicity is at most four. Unequal
coordinate exponents are paid by the same two evaluations.
Equal exponents leave a linear section supported on the three
\(S\)-lines, which must be \(S\), since a repeated Fermat line
in a plane section would contradict finiteness of the Fermat
Gauss map. This leaves only invariant heads.

For each invariant doubled ninth head \(j\), either the common
boundary pencil moves and its scalar is constant, or the
boundary stays fixed and the scalar is quadratic. Its two
leading factors each contain \(X_j\) in the pre-normalized
gauges, with normalized common leading restriction
\(X_k X_\ell\mathcal L\) at \(E_j\). At the nonreal flexes of
the \(k,\ell\) triples the rational \(\mathcal L\) is nonzero,
so both normalized factors contain \(X_k,X_\ell\). After the
prescribed \(X_j\) factor, their remaining linear factors have
product \(\mathcal L^2\), so both normalize to \(A\).
Thus write \(P=F_j^2-J_j^2\) with \(F_j\) top \(A\) and
strict anti growth \(\le3\). At \(i\) write \(P=G_i^2-J_i^2\),
with top \(A\); anti growth is at most three if unramified,
and at most \(7/2\) if ramified. The exact finite-place and
infinity normalization is that of the preceding linked
proofs (constant scalar at \(i\), and constant or quadratic
at \(j\)).

If \(i\) is ramified and has degree-seven anti square,
comparison with each \(j\) in
\((G_i+F_j)(G_i-F_j)=J_i^2-J_j^2\) forces its leading
anti coefficient to contain the three other coordinates
and \(\mathcal L\): take leading degree at each corresponding
divisor, varying \(j\) to avoid its Laurent denominator.
This is impossible with coefficient degree at most two.
If \(i\) is unramified and active at degree six, its anti root
is \(X_i^m U_i\), \(m\ge2,\deg U_i\le1\).
Compare with \(j\) on \(E_k,E_\ell\); equality of squares
forces \(U_i\) to contain \(X_j\) on both curves (triple zeros,
even if the other head is strict). A linear form with these
two restrictions is proportional to \(X_j\). Comparing with
a different \(j\) yields zero. At lower even degrees the same
argument works. At degrees where \(i\) is strict, any active
\(j\) anti square would have to be divisible by \(A\) after
localizing \(X_j\). Its leading anti coefficient would then
contain \(X_k,X_\ell,\mathcal L\), of degree at least three,
impossible at growth at most three (coefficient degree at
most two for stationary, at most one for moving). At a
remaining odd degree only a ramified \(i\) could be active;
comparison with the strict other heads again forces the
three coordinates and \(\mathcal L\). This rules out any
nonzero anti term and contradicts the quadratic bases.

This proves the unique-doubled-twelfth class-eight exclusion.
It does not cover multiple doubled twelfths, or new lower
classes with connected twelfths.
