# Integrator audit — A08 depth-one quadratic conic

A08's new construction is a useful negative control for the A07 depth-one/small-gcd branch. The exact family is
\[
p=3b^2-3b+1,
\]
\[
\begin{aligned}
x&=2u^2+4bu+4u+7b+1,\\
y&=2u^2+4bu+3u+5b,\\
z&=2u^2+4bu+5u+7b+2,\\
w&=2u^2+4bu+4u+5b+2,
\end{aligned}
\]
and satisfies \(x^3-y^3-z^3+w^3=p\) identically.

I added an independent core audit because the A08 checkpoint currently references `experiments/a08_depth_one_quadratic_conic.py`, but that path is not present on the A08 branch head. The integrator audit is
`experiments/integrator_a08_depth_one_conic_checks.py`.

For \(b=400\), it independently reconstructs the primitive candidates and deterministic minimum-current-degree conflict thinning, then verifies:
- \(392\) selected parameters and \(n=1568\) roots;
- \(M=955205\), with \(M/n^2\approx0.388512\);
- all selected A07 primitive coordinates satisfy \(s-r=1\), \(sa-rc=p\), \(g=h=1\), and \(p\nmid srac\);
- all root cube-score residues are distinct;
- the \(476040\) ordered-chord score rows have sizes from 1 to 17;
- \(R_p(p)=R_p(-p)=1560\), while every other nonzero carry has row support at most 8;
- the projective slopes and first transverse digits are both injective across the selected parameters.

The raw slope injectivity is also transparent: with
\[
r(u)=y_b(u)+z_b(u)=4u^2+8bu+8u+12b+2,
\]
\[
r(u)-r(v)=(u-v)(4(u+v)+8b+8).
\]
For \(1\le u,v\le b=400\), both nonzero factors have absolute value below \(p\), so \(r(u)\bmod p\) is injective. Since \(s(u)=r(u)+1\), the projective slope \(s/r\) is injective too.

This is an exact finite stress test, not an asymptotic theorem and not a superlinear counterexample. It shows that depth one and \(g=h=1\) alone do not force a large projective-slope fibre. A07's dangerous case must either produce additional slope concentration or be ruled out by a physical root-map theorem.

The script deliberately verifies the core exact counts above, not every auxiliary invariant in A08's longer checkpoint.
