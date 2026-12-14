# Pinned upstream sparse cubic integral · branch log

**CLAIM / PROVED.** For every integral cubic, height $M\ge1$,
$A\subseteq[1,M]\cap\mathbb Z$ and $\epsilon>0$ the full scalar
eighth moment is $O_{f,\epsilon}(M^\epsilon |A|^5)$. The exact public
cut, a filtered counting assertion, follows as well.

**IMPACT / PROOF / EXPONENTS.** The earlier accepted upstream scalar
triple theorem of @canmeng-fu bounds the sixth moment by
$O_{f,\epsilon}(M^\epsilon |A|^3)$. Taking two powers out by the
triangle inequality gives the exponent five. The earlier accepted
eighth-moment theorem already contains this step. Orthogonality and
inclusion give the filtered count. See the
[proof](notes/original-cubic-upstream-exact.md).

**OBSTRUCTIONS.** The reverse inequality alone from the integral to
a collision count would not suffice to bound the cut. Use equality.
A local derivation is not an upstream verdict. The historical geometric
bridge and isolated signed-signal questions are not dependencies.

**FILES.** [Lean](experiments/cubic_upstream/Exact.lean),
[transfer](experiments/cubic_upstream/Transfer.lean), package pins and
[source list](experiments/cubic_upstream/sources.txt) in that directory;
[workflow](.github/workflows/original-cubic-upstream.yml),
[checkpoint](checkpoints/original-cubic-upstream-exact.md) and README.

**NEXT.** On integration verify the exact source tree and repeat the
[passing action](https://github.com/Su-long-ai/math/actions/runs/49406341541/job/152069439226). Stop if all 92 sources rebuild and both
target statements retain only the three audited foundational axioms.
Do not submit upstream.
