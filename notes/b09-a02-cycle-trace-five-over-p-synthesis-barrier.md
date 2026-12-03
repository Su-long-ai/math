# B09/A02 cycle-trace composition audit — the \(5/p\) one-port gain is exactly lost at scalar synthesis

**Status: PROVED exact normalization barrier for the weighted closed-word trace. Main scalar eighth remains OPEN.**

This checkpoint composes the two pieces which are now genuinely available:

1. the row-normalized weighted physical cycle source;
2. the unrestricted-target-row literal B09 shared-character / graph-gap
   square function with normalized energy factor \(5M^{o(1)}/p\).

The result is negative but decisive:

> even after keeping every nondistinguished cycle edge as a genuine Hilbert
> coordinate, the \(5/p\) one-port square-function gain is exactly paid back
> when one synthesizes the Hilbert vector to the scalar closed-word trace.

So the weighted cycle extraction plus the existing one-port \(L^2\) theorem
does **not** close the scalar source by itself.

This is the cycle-moment form of the shared-projector barrier.  It shows
precisely what a successful successor must improve: either a genuine
multi-edge Schatten/trace norm, or the norm of the scalar synthesis map.

No denominator is frozen and the original reciprocal row weights are kept
throughout.

## 1. Exact weighted cycle Hilbert embedding

Let \(\mathcal C\) be a family of genuine closed physical words of one fixed
bounded length.

Give every word its exact positive weight
\[
W_C\ge0,
\qquad
P:=\sum_{C\in\mathcal C}W_C.
\tag{1}
\]

For the row-normalized cycle source one may take
\[
W_C
=
\prod_{e\in C}\frac1{N_{g(e)}},
\]
or the fully normalized version with the native \(n^{-2}\) factor on each
record.  The argument below is homogeneous and does not change either
normalization.

Choose one oriented literal B09 edge of every word as the distinguished
transition.  Write its physical source/target chords as
\[
(c(C),d(C)).
\]

Put every nondistinguished physical edge, opposite B09 transition, exact
carry, A02/B03 label, lift and endpoint provenance into a Hilbert coordinate
\(m(C)\).

Define
\[
\boxed{
a_{c,d}(m)
=
\begin{cases}
\sqrt{W_C},&
(c,d,m)=(c(C),d(C),m(C))
\text{ for a physical word }C,\\
0,&\text{otherwise.}
\end{cases}
}
\tag{2}
\]

Choose one deterministic distinguished-edge rule, so every word is embedded
exactly once.  Then
\[
\boxed{
\sum_{c,d}\|a_{c,d}\|^2
=
\sum_CW_C
=
P.
}
\tag{3}
\]

This is an isometric embedding of the positive cycle measure; no word or row
weight is copied.

## 2. All nondistinguished physical phases are Hilbert unitaries

For each physical frequency pair \((\xi,\chi)\), the already-proved
closed-word placement theorem makes the product of

- every nondistinguished literal B09 character;
- every nondistinguished graph-gap phase;
- opposite-transition phases;
- exact-level carry phases

a diagonal unitary
\[
U_{\xi,\chi}
\]
on the completion Hilbert space.

Thus the unnormalized distinguished transform is
\[
B_{\xi,\chi}(c)
=
U_{\xi,\chi}
\sum_d
a_{c,d}\,
\chi(\theta(c,d))
e_p(\xi r(d)),
\tag{4}
\]
with exactly the same norm as the one-port transform.

The all-target-row five-fibre theorem gives
\[
\boxed{
\sum_{c,\xi,\chi}
\|B_{\xi,\chi}(c)\|^2
\le
5M^{o(1)}p(p-1)P.
}
\tag{5}
\]

Equivalently, for
\[
\widetilde B_{\xi,\chi}
=
\frac{B_{\xi,\chi}}{p\sqrt{p-1}},
\]
\[
\boxed{
\sum_{c,\xi,\chi}
\|\widetilde B_{\xi,\chi}(c)\|^2
\le
\frac{5M^{o(1)}}p P.
}
\tag{6}
\]

## 3. Exact scalar synthesis vector

For every distinguished source chord \(c\), define the fixed Hilbert vector
\[
v_c
\]
whose coordinate corresponding to the physical word \(C\) is
\[
\sqrt{W_C}
\]
when \(c(C)=c\), and zero otherwise.

Then
\[
\boxed{
\sum_c\|v_c\|^2=P.
}
\tag{7}
\]

Because the nondistinguished phases have already been placed in
\(U_{\xi,\chi}\), the scalar literal mixed closed-word trace is exactly
\[
\boxed{
T_{\xi,\chi}
=
\sum_c
\left\langle
B_{\xi,\chi}(c),
v_c
\right\rangle.
}
\tag{8}
\]

On a genuinely graph-closed word the additive graph-gap product telescopes;
the remaining character factor is precisely the literal B09 holonomy from
the preceding checkpoint.

## 4. Cauchy gives only a constant-scale scalar upper

For every \((\xi,\chi)\),
\[
|T_{\xi,\chi}|^2
\le
\left(\sum_c\|B_{\xi,\chi}(c)\|^2\right)
\left(\sum_c\|v_c\|^2\right).
\]
By (7),
\[
|T_{\xi,\chi}|^2
\le
P
\sum_c\|B_{\xi,\chi}(c)\|^2.
\]
Summing frequencies and using (5),
\[
\boxed{
\sum_{\xi,\chi}
|T_{\xi,\chi}|^2
\le
5M^{o(1)}p(p-1)P^2.
}
\tag{9}
\]

With the natural double-Fourier normalization,
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|T_{\xi,\chi}|^2
\le
5M^{o(1)}P^2.
}
\tag{10}
\]

There is **no factor \(p^{-1}\)** on the scalar trace.

The same conclusion holds after restricting to
\[
\xi\ne0,\qquad \chi\ne1.
\]

## 5. Where the normalized \(5/p\) went

Using the normalized transform (6), equation (8) becomes
\[
T_{\xi,\chi}
=
p\sqrt{p-1}
\sum_c
\left\langle
\widetilde B_{\xi,\chi}(c),v_c
\right\rangle.
\tag{11}
\]

Hence
\[
\frac{|T_{\xi,\chi}|^2}{p^2(p-1)}
\le
P
\sum_c
\|\widetilde B_{\xi,\chi}(c)\|^2.
\]
After summing \((\xi,\chi)\), (6) gives
\[
\frac1{p^2(p-1)}
\sum_{\xi,\chi}|T_{\xi,\chi}|^2
\le
\frac{5M^{o(1)}}pP^2.
\tag{12}
\]

Multiplying by \(p\) to return to the natural scalar average
\(1/[p(p-1)]\) gives exactly (10).

Thus the analysis gain \(p^{-1}\) is not missing or mishandled:
**scalar synthesis pays back precisely one factor \(p\).**

## 6. Combination with the literal-holonomy lower

The previous checkpoint proves
\[
\mathcal E_{\rm cyc}^{\rm mix}
=
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}|T_{\xi,\chi}|^2
=
\frac{p-1}{p}
P^2
\left(
\frac1{R_{\rm hol}}-\frac1{p-1}
\right).
\tag{13}
\]

Equation (10) only gives
\[
\mathcal E_{\rm cyc}^{\rm mix}
\le
5M^{o(1)}P^2.
\tag{14}
\]

Combining (13)--(14) yields at most a constant lower bound on
\(R_{\rm hol}\).  It cannot force the \(p\)-scale holonomy spread or a scalar
power saving.

Therefore even the **concentrated-holonomy branch** is not closed by the
existing one-port \(5/p\) theorem.

## 7. Sharp abstract saturation

The loss in (10) is structurally sharp.

Take one physical Hilbert coordinate for each word, let the analysis
transform be any orthogonal character/Fourier transform saturating
Plancherel, and take the scalar synthesis vector to be the same
\(\sqrt{W_C}\) vector.

Then the analysis map has the expected normalized square-function gain, but
the inverse/synthesis map has the reciprocal norm.  Their composition is an
isometry on the scalar diagonal source.

This is exactly the finite-dimensional shared-projector model already seen
at the two-port level, now with the **actual weighted cycle Hilbert
embedding**.

So replacing Cauchy by another formal use of Plancherel cannot repair (10).

## 8. What theorem would actually improve the scalar trace

A genuine successor must strengthen at least one of the following.

### A. Multi-edge Schatten/trace gain

Prove directly, for the same shared \((\xi,\chi)\),
\[
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}
|T_{\xi,\chi}|^2
\le
p^{-\eta}M^{o(1)}P^2
\tag{15}
\]
for some fixed \(\eta>0\).

This cannot follow from the one-port \(L^2\) estimate alone; it must use
interaction between at least two separate physical edges of the same closed
word.

### B. Synthesis-rank compression

Show that after the real physical support constraints the synthesis vectors
satisfy
\[
\sum_c\|v_c\|^2
\le
p^{-\eta}P
\tag{16}
\]
after an isometric reorganization of the analysis coefficients.

The raw embedding has equality \(P\), so (16) requires a genuine quotient,
codegree or low-rank theorem; it cannot be obtained by relabeling.

### C. Independent physical selector

Produce an additional non-coboundary physical coordinate whose
orthogonality is independent of the shared graph-gap/B09 transform.
The already-audited A02 self-quotient, exact carry and private-cycle Fourier
coordinates do not qualify.

## 9. Updated signed frontier

The signed chain is now:

\[
\text{row-normalized weighted cycles}
\longrightarrow
\text{literal B09 holonomy dichotomy}
\longrightarrow
\begin{cases}
\text{character-retained cycle trace},\\
\text{broad literal holonomy},
\end{cases}
\]

but

\[
\boxed{
\text{character-retained cycle trace}
+
\text{one-port }5/p\text{ square function}
\not\Rightarrow
\text{scalar power saving}.
}
\]

The missing object is a **genuinely multi-edge** norm theorem or an
arithmetic inverse on broad literal B09 holonomy.

This is now the first unresolved interface after the moving-denominator,
row-weight, exact-level, opposite-transition and weighted-carrier problems.
