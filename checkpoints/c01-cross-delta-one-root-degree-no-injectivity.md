# C01 checkpoint — cross-delta one-root degree does not require score injectivity

**Status: PROVED strengthening of the preceding one-root aggregate-degree checkpoint. Scalar eighth remains OPEN outside the concentrated cross-delta branch.**

The preceding checkpoint bounds the full cross-delta Gram degree by fixing one
physical output root. Its proof used injectivity of P on the cleaned
first-prime root core to make the complementary root unique.

That injectivity is unnecessary.

On the live endpoint-disjoint nonzero-potential branch, fix an input
conditional state. The full gamma/r/s orthogonality again fixes
\[
T(U_1)=T(V_1)=C,
\qquad
\Phi(U_1)\Phi(V_1)=K\ne0.
\tag{1}
\]

Fix only one output root, say
\[
u=u_0
\]
in
\[
V_1=(v',u_0).
\]

Then
\[
P(v')=C-P(u_0)
\tag{2}
\]
is an ordinary cubic equation. Hence over the algebraic closure it has at
most three roots:
\[
\boxed{\#\{v'\}\le3.}
\tag{3}
\]

For each such \(v'\), endpoint-disjointness and the standard
\(p\equiv3\pmod4\) depressed-coordinate prime pool give
\[
\Phi(V_1)\ne0.
\]
Therefore
\[
\Phi(U_1)=K/\Phi(V_1)
\]
is fixed. Together with
\[
T(U_1)=C,
\]
A01's fixed-\((T,\Phi)\) pair-code theorem leaves at most six ordered
residue pairs \(U_1=(u',v)\).

Thus, without any score-injectivity assumption,
\[
\boxed{
\#\{e': e\mathcal G e',\ u(e')=u_0\}
\le18
}
\tag{4}
\]
at the residue level, uniformly across all output rows, all
\(\delta=g-h\), and all Mellin scalings.

The same bound holds for each of the four output roles and in reverse.

Since there are \(n\) physical choices for one prescribed role,
\[
\boxed{
\deg_\pm\mathcal G_{\rm all-\delta}
\le18\,n\,M^{o(1)}.
}
\tag{5}
\]

With the genuine conditional-state atom cap
\[
\omega\le n^{-2+o(1)},
\]
Schur gives again
\[
\boxed{
\|K_{\rm all-\delta}\|_{2\to2}
\le n^{-1+o(1)}.
}
\tag{6}
\]

The only excluded case is a zero pair potential. In depressed coordinates
\[
\Phi(a,b)\asymp a^2+b^2,
\]
and on \(p\equiv3\pmod4\) this vanishes only at \(a=b=0\), i.e. the
repeated-pair lane already removed from the endpoint-disjoint generic
sector.

Therefore the cross-delta aggregate-degree theorem is independent of
the stronger P-injective root-core cleanup.

No global STATUS/HANDOFF edit is made.
