# A01 checkpoint — global eighth self-bootstrap to tiny score rows

**CLAIM — PROVED reduction; main theorem OPEN.**

For one dyadic row scale (R),
[
W_{p,R}(t)
le
rac{B_{p,R}(t)}{n^2R},
]
where (B_{p,R}(t)) is an unweighted subcount of the original four-root
scalar multiplicity (B(t)).

Since a nonzero (t=O(M^3)) has only (O(1)) first-range prime divisors,
[
oxed{
sum_{p,t}W_{p,R}(t)^2
ll
rac{E_8(P,A)}{n^4R^2}.
}
]

If
[
E_8(P,A)le n^{5+Delta+o(1)}
]
and the selected Fourier band forces
[
sum_{p,t}W_{p,R}(t)^2
ge n^{1+delta/2-o(1)},
]
then
[
oxed{
Rle n^{Delta/2-delta/4+o(1)}.
}
]

Choose a dyadic band realizing the global excess exponent
[
E_8(P,A)=n^{5+delta_*+o(1)}.
]
Then every live row scale satisfies
[
oxed{
Rle n^{delta_*/4+o(1)}.
}
]

Since a retained heavy colored level has
[
m_{p,t}ge n^{1+delta_*/2-o(1)}
]
and one row contributes at most (n^{o(1)}R) records to one exact carry,
every such heavy level must use
[
oxed{
R_p(t)ge n^{1+delta_*/4-o(1)}
}
]
distinct score rows.

**IMPACT.** The final zero-mode obstruction is not merely a small/medium-row
problem: on a maximal counterexample band it is a **superlinear collection
of tiny rows**.  This is the correct regime in which to apply latest main's
mutual-Sidon score-row theorem.

**NEXT.** Exploit simultaneous mutual-Sidon geometry across the
(n^{1+delta/4-o(1)}) active rows on one exact carry.  Pairwise bounds are
already optimal; seek a many-row incidence / orthogonality inequality or a
shared-root obstruction.

**FILES.**
- `notes/a01-global-eighth-row-self-bootstrap.md`
