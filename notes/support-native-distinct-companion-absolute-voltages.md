# True distinct-chord companion: two absolute voltages and native score are finite at every level

**Result.** For the actual [C02 companion conormal chart](https://github.com/Su-long-ai/math/blob/0201998857bce39cbeebf6c1a95eca0425052bcf/checkpoints/c02-companion-complete-outer-conormal.md), its two distinct oriented target chords share a positive root, not their negative root. Fix the two source chords and fix both **absolute additive voltages** and the actual target score. At most \(48\) ordered active triples survive over the algebraic closure on the live chart, without prescribing either multiplicative coordinate. Moreover, on every curve that fixes both absolute voltages, the nonconstant target-score projection has degree a positive multiple of three. In particular no geometric section or bisection of that score projection exists. The proof works in characteristic zero and every characteristic \(>3\).

This does not assert that fixing both **derivatives** fixes the absolute voltages or their menu, nor that a native congruence lifts to characteristic zero. It is an absolute-label theorem for the genuinely different target chords; the separate same-chord quadratic expansion theorem has different hypotheses.

## 1. The geometry uses exactly the old additive quantities

Let \(f(x)=x^3+\kappa x\). Fix source chords \(c_i=(x,y_i)\) with \(j_i=x-y_i\), \(G_i=f(x)-f(y_i)\). In the exact C02 companion chart the target chords are \(d_i=(a,v_i)\), \(v_1\ne v_2\); the common positive \(a\) is the actual target root, not a chosen interpolation variable. Put \(r_i=a-v_i\), \(D_i=f(a)-f(v_i)\). The physical voltages and the actual negative-pair score are
\[
 z_i=\frac{r_i(G_i-D_i)}{j_i-r_i},\qquad
 C=f(v_1)+f(v_2).
\tag{1}
\]
The live chart keeps \(r_i,j_i-r_i\ne0\). The usual affine depression relates \(C\) to the literal negative score up to fixed scale and offset. Since the exact record level \(h\) is fixed in the strip, differences of this score equal upper-score differences. No new Fourier frequency or altered score is introduced.

To fix two absolute voltages is exactly to impose the two degree-four equations
\[
 r_i(D_i-G_i-z_i)+j_i z_i=0,\qquad i=1,2.
\tag{2}
\]
Zero values of an absolute voltage are allowed if the displayed open conditions still hold. The requisite pole calculation is over the algebraic closure.

## 2. Score poles read the common physical root with multiplicity three

Let \(B\) be any irreducible curve in the live locus of (2), with its smooth projective normalization. The coordinate functions \(a,v_1,v_2\) are rational on \(B\). At a place where \(a\) is finite, either \(v_i\) cannot have a pole: its pole would make \(r_i\) have a pole, and
\[
 f(a)-f(v_i)=G_i+z_i-\frac{j_i z_i}{r_i}
\tag{3}
\]
would force a pole on the left and a bounded right side. Thus both \(v_i\), and then \(C\), are finite wherever \(a\) is finite.

Conversely let \(a\) have pole order \(m>0\). If \(r_i\) has a pole or a nonzero finite limit, the right side of (3) is bounded, and \(f(v_i)\) has exactly the same leading order \(-3m\) and the same leading coefficient as \(f(a)\). If \(r_i\) tends to zero, \(v_i=a-r_i\) gives the same conclusion directly, irrespective of the order or cancellation of (3). Therefore at every pole of \(a\),
\[
 C=f(v_1)+f(v_2)\ \sim\ 2f(a)
\tag{4}
\]
at the place. The two leading terms have the same sign as functions; no independence or real-order assumption is being used. Characteristic is not two, so \(C\) has pole order exactly \(3m\). These are all poles of \(C\), proving the exact equality of polar divisors \((C)_\infty=3(a)_\infty\). In particular a nonconstant curve has nonconstant \(C\), because otherwise (4) would force all three affine coordinates to be constant. The degree statement follows by taking degrees of the polar divisors. This also rules out sections or bisections after passing to a geometric closure, not just rational ones.

## 3. Uniform absolute count and literal lifting

Intersect (2) with \(f(v_1)+f(v_2)=C_0\), of degree three. A positive-dimensional live component would contain a live affine curve (or a curve obtained by general sections), contradicting §2. The number of isolated geometric live triples is therefore bounded by \(4\cdot4\cdot3=48\) by Bézout. Extraneous denominator components are not live and do not increase the isolated intersection count. This argument does not stop merely at a generically nonzero Jacobian.

On the actual prime-\(q\) signed-injective support each of the three residues lifts to at most one physical root. The unused fourth root is read modulo \(q\) from its binary score equation with \(a\) and the native level, with at most three possibilities even without score injectivity, or at most one under the retained score injection. In the literal setting the already-fixed exact \(h\) and \(C\) also fix its exact score. Thus a predetermined menu of \(J\) *absolute* triples \((C,z_1,z_2)\) has \(O(J)\) full record completions on this exact signed-injective strip. No estimate is stated when the full native target score ranges over the original \(K\) columns, or when one only knows a fixed derivative \((\Delta C,\Delta z_1,\Delta z_2)\).

Finally, degree divisible by three is not a finite-field density saving: in the pure inert case, whenever \(z_1=z_2=0\) is allowed on an auxiliary additive chart, (3) reads \(v_i^3=a^3-G_i\) and \(C=2a^3-G_1-G_2\), which can vary over the entire prime field before the live deletions. The claim is geometric and absolute, not a promise of gaps in actual score columns.

The [prime-field regression](../experiments/check_support_native_distinct_companion_absolute_voltages.js) checked 968,310 actual triples in six inert or split fields and three pure/nonpure coefficient choices, including 42,369 with a zero absolute voltage. The largest observed ordered active fibre was 27; the uniform geometric bound is proved above.
